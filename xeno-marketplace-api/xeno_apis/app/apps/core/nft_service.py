import json
from django.conf import settings
from rest_framework import status
from typing import TypedDict, Optional, Unpack, List
from apps.core.arweave_service import put_arweave_store_queue
from apps.core.exceptions import *
from apps.core.nft_withdraw_service import put_nft_withdraw_queue
from apps.core.xeno_nft_service import *
from apps.portal_api.models import *
from apps.core import UserService, Web3API
from django.db import transaction
from django.db.models import Value, F
from django.forms.models import model_to_dict
from urllib.parse import urlparse
from django.db.models import Q
from apps.core import SystemConstraintService, UserBalanceService
import requests
import datetime
from zoneinfo import ZoneInfo
from django.utils import timezone
import pytz
from datetime import datetime, timedelta


class NFTService:
    def __new__(cls):
        raise NotImplementedError()

    class CreateType(TypedDict):
        game_user_id: str | None
        common_user_id: str | None
        nft_type: int
        reference_id: str
        metadata_uri: str
        ipfs_image: str
        local_image: str

    @classmethod
    def create(cls, **kwargs: Unpack[CreateType]) -> NFT:
        with transaction.atomic():
            user = UserService.get(**kwargs)
            nft_type_id = kwargs.get('nft_type')
            metadata_uri = kwargs.get('metadata_uri')
            ipfs_image_uri = kwargs.get('ipfs_image_uri')
            local_image_uri = kwargs.get('local_image_uri')
            reference_id = kwargs.get('reference_id')
            serial_id = kwargs.get('serial_id')

            network = Network.objects.get(pk=settings.BSC_NETWORK_ID)

            nft_token_id = Web3API.get_next_nft_token_id(network.chain_id)

            nft = NFT.objects.create(
                owner=user,
                nft_type=NFTType.objects.get(pk=nft_type_id),
                nft_token_id=nft_token_id,
                reference_id=reference_id,
                serial_id=serial_id,
                metadata_uri=metadata_uri + str(nft_token_id),
                local_image_path1=urlparse(local_image_uri).path,
                local_image_path2=urlparse(ipfs_image_uri).path,
                status=NFT.Status.OPEN)

            return nft

    @classmethod
    def get(cls, **kwargs):
        id = kwargs.get('id')
        nft = NFT.objects.get(pk=id)
        return nft

    class TransactionsType(TypedDict):
        game_user_id: Optional[str]
        common_user_id: Optional[str]
        division: str
        from_date: str
        to_date: str
        page: int
        page_size: int

    @classmethod
    def transactions(cls, **kwargs: Unpack[TransactionsType]):
        with transaction.atomic():
            user = UserService.get(**kwargs)
            division = kwargs.get('division')
            page = kwargs.get('page', 1)
            page_max = kwargs.get(
                'page_max', settings.REST_FRAMEWORK['PAGE_SIZE'])
            offset = (page - 1) * page_max
            from_date = kwargs.get('from_date')
            to_date = kwargs.get('to_date')

            # TODO: use union
            # DEPOSIT
            if division is None or division.upper() == 'DEPOSIT':
                nft_deposits = NFTDeposit.objects.annotate(division=Value('DEPOSIT')).annotate(deposit_id=F('id')).filter(
                    user=user,
                ).order_by('-created_at')[offset:offset + page_max]

                if from_date and to_date:
                    nft_deposits = nft_deposits.filter(
                        created_at__range=[from_date, to_date])
                elif from_date:
                    nft_deposits = nft_deposits.filter(
                        created_at__gte=from_date)
                elif to_date:
                    nft_deposits = nft_deposits.filter(created_at__lte=to_date)

                nft_deposits_count = NFTDeposit.objects.filter(
                    user=user).count()
            else:
                nft_deposits = None
                nft_deposits_count = 0

            # WITHDRAW
            if division is None or division.upper() == 'WITHDRAW':
                nft_withdraws = NFTWithdrawal.objects.annotate(division=Value('WITHDRAW')).annotate(withdraw_id=F('id')).filter(
                    user=user,
                ).order_by('-created_at')[offset:offset + page_max]

                if from_date and to_date:
                    nft_withdraws = nft_withdraws.filter(
                        created_at__range=[from_date, to_date])
                elif from_date:
                    nft_withdraws = nft_withdraws.filter(
                        created_at__gte=from_date)
                elif to_date:
                    nft_withdraws = nft_withdraws.filter(
                        created_at__lte=to_date)

                nft_withdraws_count = NFTWithdrawal.objects.filter(
                    user=user).count()
            else:
                nft_withdraws = None
                nft_withdraws_count = 0

            transctions = list(nft_deposits.values()) if nft_deposits else []
            if nft_withdraws:
                transctions += list(nft_withdraws.values())
            transctions.sort(key=lambda t: t['created_at'], reverse=True)

            return (transctions[:page_max], nft_deposits_count + nft_withdraws_count)

    @classmethod
    def mint(cls, **kwargs):
        nft_id = kwargs.get('nft_id')
        network_id = kwargs.get('network_id')

        try:
            nft = NFT.objects.get(pk=nft_id)
            network = Network.objects.get(pk=network_id)
        except NFT.DoesNotExist:
            raise ParameterValidationException('NFT not found.')
        except Network.DoesNotExist:
            raise ParameterValidationException('Network not found.')

        url = f'{settings.WEB3_URL}/nft/mint'
        data_encoded = json.dumps({
            'api_key': settings.WEB3_API_KEY,
            'token_id': nft.nft_token_id,
            'meta_uri': nft.metadata_uri,
            'network_id': network.chain_id,
        })
        headers = {'content-type': 'application/json'}
        response = requests.post(url, data=data_encoded, headers=headers)
        if response.status_code != status.HTTP_200_OK:
            raise (Exception(response.content))

        return response

    @classmethod
    def withdraw(cls, nft_id: int, fee_token_id: int = 1, **kwargs):
        # TODO fee_token_id: int = 1 は後で消す
        with transaction.atomic():
            if not SystemConstraintService.nft_withdrawal:
                raise SystemNFTWithdrawException()

            user = UserService.get(**kwargs)

            if not user.withdraw_enabled:
                raise UserNFTWithdrawException()

            nft = NFT.objects.get(pk=nft_id)

            if nft.status != NFT.Status.OPEN:
                raise UserNFTWithdrawException()

            # 出品制御フラグ
            if user.exhibit_control_flag == 0:
                # NFT購入時、出品2週間制限
                if nft.purchased_at is not None and timezone.now() - nft.purchased_at < datetime.timedelta(days=14):
                    raise UserNFTPrematureWithdrawalException()
                # NFT付与時、出品2週間制限
                if timezone.now() - nft.created_at < datetime.timedelta(days=14):
                    raise UserNFTPrematureWithdrawalException()

            # 手数料
            try:
                nft_withdrawal_fee = NFTWithdrawalFee.objects.get(
                    token_id=fee_token_id, status=NFTWithdrawalFee.Status.ACTIVE)
            except NFTWithdrawalFee.DoesNotExist:
                raise XenoException(
                    f'NFTWithdrawalFee setting is missing. (fee_token_id={fee_token_id})')

            nft_withdrawal = NFTWithdrawal.objects.create(
                user=user,
                nft=nft,
                fee_token_id=fee_token_id,
                nft_withdrawal_fee=nft_withdrawal_fee,
                withdraw_fee=nft_withdrawal_fee.fee,
                withdraw_status=NFTWithdrawal.Status.PROCESSING,
            )

            UserBalanceService.use_token(
                common_user_id=user.id,
                token_id=fee_token_id,
                amount=nft_withdrawal_fee.fee,
                cashflow_type=Cashflow.Type.USED,
                platform_id=3,
                withdraw_fee=0,
            )

            network = Network.objects.get(pk=settings.BSC_NETWORK_ID)

            put_nft_withdraw_queue(nft_withdrawal, network=network)

            return nft_withdrawal

    @classmethod
    def list_queryset(cls, nft_type_id: Optional[List[int] | List[str] | int | str] = None, **kwargs):
        user = UserService.get(**kwargs)

        qs = NFT.objects.filter(
            ~Q(status=NFT.Status.BURN),
            ~Q(status=NFT.Status.WITHDRAWED),
            ~Q(status=NFT.Status.CLOSED),
            owner=user)

        if type(nft_type_id) is list:
            qs = qs.filter(nft_type__in=nft_type_id)
        elif nft_type_id:
            qs = qs.filter(nft_type=nft_type_id)

        qs = qs.order_by('-created_at', 'nft_type_id', '-id')

        return qs

    @classmethod
    def merged_nft_list(cls, *,
                        nft_type_id: list | int | str = None,
                        **kwargs):
        user = UserService.get(**kwargs)

        qs = NFT.objects.filter(
            ~Q(status=NFT.Status.BURN),
            ~Q(status=NFT.Status.WITHDRAWED),
            ~Q(status=NFT.Status.CLOSED),
            owner=user)

        if type(nft_type_id) is list:
            nft_type_ids = [int(id) for i in nft_type_id]
        elif nft_type_id:
            nft_type_ids = [int(nft_type_id)]
        else:
            nft_type_ids = None

        if nft_type_ids:
            qs = qs.filter(nft_type__in=nft_type_ids)

        qs = qs.order_by('-created_at', 'nft_type_id', '-id')

        data = []

        for i in qs:
            data.append({
                'distribution_source': i.distribution_source.name if i.distribution_source else None,
                'id': i.id,
                'ipfs_image_uri': i.ipfs_image_uri,
                'is_nft': i.is_nft,
                'local_image_uri1': i.local_image_uri1,
                'local_image_uri2': i.local_image_uri2,
                'metadata_uri': i.metadata_uri,
                'minted_at': i.minted_at,
                'nft_token_id': i.nft_token_id,
                'nft_type_id': i.nft_type.id,
                'owner_user_id': i.owner.id.hex,
                'purchased_at': i.purchased_at,
                'reference_id': i.reference_id,
                'serial_id': i.serial_id,
                'status': i.status,
                'created_at': i.created_at,
            })

        if user.game_user_id and (not nft_type_ids or 1 in nft_type_ids):
            unit_qs = XenoShared_UserUnitT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id, delete_flg=False).order_by('-create_time', '-user_unit_id')

            for i in unit_qs:
                # 無料xenoと無料ヒカルxenoを取得
                unit_nft = XenoNFT_NFTUnitT.objects.filter(
                    nft_unit_id=i.nft_unit_id,
                    rarity__in=[0, 22],
                    delete_flg=False).first()
                if not unit_nft:
                    continue

                unit = XenoMaster_UnitM.objects.filter(
                    unit_id=unit_nft.unit_id, delete_flg=False).first()
                if not unit:
                    continue

                image_path = None
                if unit_nft.rarity == 22:
                    image_path = cls.get_hikaru_image_path_by_unit_class(
                        unit.unit_class)
                else:
                    image_path = cls.get_image_path_by_unit_class(
                        unit.unit_class)
                    if not image_path:
                        continue

                    # 無料xenoを必殺技によって目のデザインを変える
                    unit_skills = XenoMaster_SkillCardM.objects.filter(
                        skill_card_id=unit_nft.special_card_id
                    ).first()
                    image_path = cls.change_image_path_by_special_body_parts_id(
                        image_path, unit_skills.special_body_parts_id)

                data.append({
                    'distribution_source': None,
                    'id': None,
                    'ipfs_image_uri': None,
                    'is_nft': False,
                    'local_image_uri1': None,
                    'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + image_path,
                    'metadata_uri': None,
                    'minted_at': None,
                    'nft_token_id': None,
                    'nft_type_id': 1,
                    'owner_user_id': user.id.hex,
                    'purchased_at': None,
                    'reference_id': i.nft_unit_id,
                    'serial_id': unit_nft.serial_id,
                    'status': 'OPEN',
                    'created_at': i.create_time,
                })

        if user.game_user_id and (not nft_type_ids or 2 in nft_type_ids):
            weapon_qs = XenoShared_UserWeaponT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id, delete_flg=False).order_by('-create_time', '-user_weapon_id')

            for i in weapon_qs:
                weapon_nft = XenoNFT_NFTWeaponT.objects.filter(
                    nft_weapon_id=i.nft_weapon_id, rarity__in=[1, 2], delete_flg=False).first()
                if not weapon_nft:
                    continue

                weapon = XenoMaster_WeaponM.objects.filter(
                    weapon_id=weapon_nft.weapon_id, delete_flg=False).first()
                if not weapon:
                    continue

                data.append({
                    'distribution_source': None,
                    'id': None,
                    'ipfs_image_uri': None,
                    'is_nft': False,
                    'local_image_uri1': None,
                    'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + '/weapon/wk01_weaponmkt_%08d.png' % weapon_nft.weapon_id,
                    'metadata_uri': None,
                    'minted_at': None,
                    'nft_token_id': None,
                    'nft_type_id': 2,
                    'owner_user_id': user.id.hex,
                    'purchased_at': None,
                    'reference_id': i.nft_weapon_id,
                    'serial_id': weapon_nft.serial_id,
                    'status': 'OPEN',
                    'created_at': i.create_time,
                })

        if user.game_user_id and (not nft_type_ids or 3 in nft_type_ids):
            charm_qs = XenoShared_UserCharmT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id, delete_flg=False).order_by('-create_time', '-user_charm_id')

            for i in charm_qs:
                charm_nft = XenoNFT_NFTCharmT.objects.filter(
                    nft_charm_id=i.nft_charm_id, rarity__in=[1, 2], delete_flg=False).first()
                if not charm_nft:
                    continue

                charm = XenoMaster_CharmM.objects.filter(
                    charm_id=charm_nft.charm_id, delete_flg=False).first()
                if not charm:
                    continue

                data.append({
                    'distribution_source': None,
                    'id': None,
                    'ipfs_image_uri': None,
                    'is_nft': False,
                    'local_image_uri1': None,
                    'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + '/charm/wk01_charmmkt_%08d.png' % charm_nft.charm_id,
                    'metadata_uri': None,
                    'minted_at': None,
                    'nft_token_id': None,
                    'nft_type_id': 3,
                    'owner_user_id': user.id.hex,
                    'purchased_at': None,
                    'reference_id': i.nft_charm_id,
                    'serial_id': charm_nft.serial_id,
                    'status': 'OPEN',
                    'created_at': i.create_time,
                })

        if user.game_user_id and (not nft_type_ids or 5 in nft_type_ids):
            box_qs = XenoShared_UserTreasureChestT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id,
                delete_flg=False,
                type__in=[1, 4, 5],
                status=1
            ).order_by('-expire_time')

            for i in box_qs:
                data.append({
                    'box_type': i.type,
                    'user_treasure_chest_id': i.user_treasure_chest_id,
                    'box_expire_time': i.expire_time,
                    'distribution_source': None,
                    'id': None,
                    'ipfs_image_uri': None,
                    'is_nft': False,
                    'local_image_uri1': None,
                    'local_image_uri2': None,
                    'metadata_uri': None,
                    'minted_at': None,
                    'nft_token_id': None,
                    'nft_type_id': 5,
                    'owner_user_id': user.id.hex,
                    'purchased_at': None,
                    'reference_id': None,
                    'serial_id': None,
                    'status': 'OPEN',
                    'created_at': i.create_time,
                })

        data.sort(key=lambda t: t['created_at'], reverse=True)

        return data

    class SalePurchaseHitoriesQuerysetType(TypedDict):
        user: Optional[User]
        user_id: Optional[int]

    @classmethod
    def sale_purchase_histories_queryset(cls, **kwargs: Unpack[SalePurchaseHitoriesQuerysetType]):
        user = kwargs.get('user') or User.objects.get(pk=kwargs.get('user_id'))
        qs = NFTSalePurchaseHistory.objects.filter(
            user=user, status=NFTSalePurchaseHistory.Status.SUCCESS).order_by('-created_at')
        return qs

    @classmethod
    def get_datail_dict(cls, id: int, nft_type_id: int | None = None, reference_id: int | None = None, user: User | None = None):
        conditions = ~Q(status=NFT.Status.BURN) & \
            ~Q(status=NFT.Status.WITHDRAWED) & ~Q(status=NFT.Status.CLOSED)
        try:
            if user:
                if id:
                    nft = NFT.objects.get(conditions, pk=id, owner=user)
                    return cls.nft_to_dict(nft)
                elif nft_type_id == 1:
                    user_unit = XenoShared_UserUnitT.objects.using(user.game_user_id).get(
                        user_id=user.game_user_id, nft_unit_id=reference_id)
                    user_nft = XenoNFT_NFTUnitT.objects.get(
                        nft_unit_id=user_unit.nft_unit_id, delete_flg=False)
                    unit = XenoMaster_UnitM.objects.get(
                        unit_id=user_nft.unit_id, delete_flg=False)
                    image_path = cls.get_image_path_by_unit_class(
                        unit.unit_class)
                elif nft_type_id == 2:
                    user_weapon = XenoShared_UserWeaponT.objects.using(user.game_user_id).get(
                        user_id=user.game_user_id, nft_weapon_id=reference_id)
                    user_nft = XenoNFT_NFTWeaponT.objects.get(
                        nft_weapon_id=user_weapon.nft_weapon_id, delete_flg=False)
                    image_path = '/weapon/wk01_weaponmkt_%08d.png' % user_nft.weapon_id
                elif nft_type_id == 3:
                    user_charm = XenoShared_UserCharmT.objects.using(user.game_user_id).get(
                        user_id=user.game_user_id, nft_charm_id=reference_id)
                    user_nft = XenoNFT_NFTCharmT.objects.get(
                        nft_charm_id=user_charm.nft_charm_id, delete_flg=False)
                    image_path = '/charm/wk01_charmmkt_%08d.png' % user_nft.charm_id
                else:
                    raise NFTNotFoundException()

                nft = {
                    'distribution_source': None,
                    'id': 0,
                    'name': None,
                    'ipfs_image_uri': None,
                    'is_nft': False,
                    'local_image_uri1': None,
                    'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + image_path,
                    'metadata_uri': None,
                    'minted_at': None,
                    'nft_token_id': None,
                    'nft_type_id': nft_type_id,
                    'owner_user_id': user.id.hex,
                    'purchased_at': None,
                    'reference_id': reference_id,
                    'serial_id': user_nft.serial_id,
                    'status': 'OPEN',
                    'selling_price': None,
                    'nft_distribution_source': None,
                    'created_at': None,
                    'details': {
                        'character': get_character(reference_id=reference_id) if nft_type_id == 1 else None,
                        'weapon': get_weapon(reference_id=reference_id) if nft_type_id == 2 else None,
                        'charm': get_charm(reference_id=reference_id) if nft_type_id == 3 else None,
                        'art': get_nft_art(reference_id=reference_id) if nft_type_id == 4 else None,
                    }
                }
                return nft
            else:
                nft = NFT.objects.get(conditions, pk=id)
                return cls.nft_to_dict(nft)
        except ObjectDoesNotExist:
            raise NFTNotFoundException()

    @classmethod
    def get_listing_nft_datail(cls, id: int):
        try:
            nft_listing = NFTListing.objects.get(nft__id=id)
            return cls.nft_to_dict(nft_listing.nft)
        except NFTListing.DoesNotExist:
            raise NFTNotFoundException()

    class ListType(TypedDict):
        nft_token_ids: Optional[list]

    @classmethod
    def list_info_dict(cls, **kwargs: Unpack[ListType]):
        nfts = NFT.objects.filter(nft_token_id__in=kwargs.get('nft_token_ids'))

        nft_infos = []
        for nft in nfts:
            nft_infos.append(cls.nft_to_dict(nft, need_detail=False))

        return nft_infos

    @classmethod
    def nft_to_dict(cls, nft: NFT, *, need_detail: bool = True) -> dict:
        nft_type = nft.nft_type

        data = model_to_dict(nft)
        data['owner_user_id'] = data.pop('owner').hex
        data['nft_type_id'] = data.pop('nft_type')
        data['serial_id'] = nft.serial_id
        data['local_image_uri1'] = nft.local_image_uri1
        data['local_image_uri2'] = nft.local_image_uri2
        data['nft_distribution_source'] = nft.distribution_source.name if nft.distribution_source is not None else None
        data['selling_price'] = nft.nftlisting.selling_price \
            if hasattr(nft, 'nftlisting') else None
        if not need_detail:
            return data
        data['details'] = {
            'character': get_character(reference_id=nft.reference_id) if nft_type.code == NFTType.Code.XENO else None,
            'weapon': get_weapon(reference_id=nft.reference_id) if nft_type.code == NFTType.Code.WEAPON else None,
            'charm': get_charm(reference_id=nft.reference_id) if nft_type.code == NFTType.Code.CHARM else None,
            'art': get_nft_art(reference_id=nft.reference_id) if nft_type.code == NFTType.Code.NFT_ART else None,
        }
        data['created_at'] = nft.created_at
        data['updated_at'] = nft.updated_at
        return data

    class TransactionsQuerysetType(TypedDict):
        user: Optional[User]

    @classmethod
    def transactions_queryset(cls, **kwargs: Unpack[TransactionsQuerysetType]):
        with transaction.atomic():
            user = kwargs.get('user')

            deposit_qs = NFTDeposit.objects.filter(user=user).values(
                'id', 'created_at', status=F('deposit_status'),
                type=Value('DEPOSIT'), route=Value(''),
                qs_tx_hash=F('nftdepositnetwork__tx_hash'),
                chain_id=F('nftdepositnetwork__network__chain_id'), qs_amount=Value(0), qs_token=Value(''),
                seller_id=Value(''), qs_nft_token_id=F('nft_token_id'),
            )

            withdraw_qs = NFTWithdrawal.objects.filter(user=user).values(
                'id', 'created_at', status=F('withdraw_status'),
                type=Value('WITHDRAW'), route=Value(''),
                qs_tx_hash=F('nftwithdrawalnetwork__tx_hash'),
                chain_id=F('nftwithdrawalnetwork__network__chain_id'), qs_amount=Value(0), qs_token=Value(''),
                seller_id=Value(''), qs_nft_token_id=F('nft__nft_token_id'),
            )

            trade_qs = NFTTrade.objects.filter(Q(buyer_user=user) | Q(seller_user=user)).exclude(
                nftsellerpayment__id__isnull=True).prefetch_related('nftsellerpayment').values(
                'id', 'created_at', status=F('nftsellerpayment__payment_status'),
                type=Value('TRADE'), route=Value(''),
                qs_tx_hash=Value(''),
                chain_id=Value(0), qs_amount=F('price'), qs_token=Value(''),
                seller_id=F('seller_user_id'), qs_nft_token_id=Value(''),
            )

            sale_purchase_histories_qs = NFTSalePurchaseHistory.objects.filter(user=user, status='SUCCESS').values(
                'id', 'created_at', 'status',
                type=F('nft_sale__name'), route=F('payment_method'),
                qs_tx_hash=F('tx_hash'),
                chain_id=F('network_chain_id'), qs_amount=F('amount'), qs_token=F('token_code'),
                seller_id=Value(''), qs_nft_token_id=Value(''),
            )

            qs = deposit_qs.union(withdraw_qs).union(
                trade_qs).union(sale_purchase_histories_qs)
            qs = qs.order_by('-created_at', '-id')
            return qs

    @classmethod
    def change_nft_status_from_importing_to_open(cls):

        tokyo_timezone = pytz.timezone('Asia/Tokyo')
        tokyo_now = datetime.now(tokyo_timezone)
        tokyo_yesterday = tokyo_now - timedelta(days=1)
        NFT.objects.filter(status=NFT.Status.IMPORTING, updated_at__lte=tokyo_yesterday) \
            .update(status=NFT.Status.OPEN, updated_at=tokyo_now)

    @classmethod
    def get_hikaru_image_path_by_unit_class(cls, unit_class: int):
        if unit_class == 1:  # サムライ
            return '/xeno/wk01_04_01_00_022_00_00000_00000_00000_00000_00000_00000.png'
        elif unit_class == 2:  # ブレイカー
            return '/xeno/wk01_04_02_00_023_00_00000_00000_00000_00000_00000_00000.png'
        elif unit_class == 3:  # ガーディアン
            return '/xeno/wk01_04_03_00_024_00_00000_00000_00000_00000_00000_00000.png'
        elif unit_class == 4:  # サイキック
            return '/xeno/wk01_04_04_00_025_00_00000_00000_00000_00000_00000_00000.png'
        elif unit_class == 5:  # ニンジャ
            return '/xeno/wk01_04_05_00_026_00_00000_00000_00000_00000_00000_00000.png'
        elif unit_class == 6:  # グラップラー
            return '/xeno/wk01_04_06_00_027_00_00000_00000_00000_00000_00000_00000.png'
        else:
            return None

    @classmethod
    def get_image_path_by_unit_class(cls, unit_class: int):
        if unit_class == 1:  # サムライ
            return '/xeno/wk01_01_01_00_000_01_00101_00101_00101_00101_00101_00101.png'
        elif unit_class == 2:  # ブレイカー
            return '/xeno/wk01_01_02_00_000_02_00101_00101_00101_00101_00101_00101.png'
        elif unit_class == 3:  # ガーディアン
            return '/xeno/wk01_01_03_00_000_02_00101_00101_00101_00101_00101_00101.png'
        elif unit_class == 4:  # サイキック
            return '/xeno/wk01_01_04_00_000_02_00101_00101_00101_00101_00101_00101.png'
        elif unit_class == 5:  # ニンジャ
            return '/xeno/wk01_01_05_00_000_01_00101_00101_00101_00101_00101_00101.png'
        elif unit_class == 6:  # グラップラー
            return '/xeno/wk01_01_06_00_000_01_00101_00101_00101_00101_00101_00101.png'
        else:
            return None

    @classmethod
    def change_image_path_by_special_body_parts_id(cls, image_url: str, special_body_parts_id: int):
        str_list = list(image_url)
        str_list[25] = str(special_body_parts_id)
        str_changed = "".join(str_list)
        return str_changed

    @classmethod
    def arweave_deploy(cls, *args, **kwargs):
        nft: NFT = kwargs.get('nft')
        if not nft:
            nft_token_id = kwargs.get('nft_token_id')
            if nft_token_id:
                nft = NFT.objects.filter(nft_token_id=nft_token_id).first()
            else:
                nft = None
        if not nft:
            raise NFTNotFoundException()

        put_arweave_store_queue(
            nft, settings.NFT_IMAGE_CDN_URI_PREFIX + nft.local_image_path2)

    @classmethod
    def get_nft(cls, *,
                reference_id: int,
                nft_type: int | str = None,
                **kwargs):
        user = UserService.get(**kwargs)

        qs = NFT.objects.filter(
            owner=user,
            reference_id=reference_id,
            nft_type_id=nft_type
        )

        # NFTの場合
        if qs.count() == 1:
            nft_instance = qs.first()

            return {
                'distribution_source': nft_instance.distribution_source.name if nft_instance.distribution_source else None,
                'id': nft_instance.id,
                'ipfs_image_uri': nft_instance.ipfs_image_uri,
                'is_nft': nft_instance.is_nft,
                'local_image_uri1': nft_instance.local_image_uri1,
                'local_image_uri2': nft_instance.local_image_uri2,
                'metadata_uri': nft_instance.metadata_uri,
                'minted_at': nft_instance.minted_at,
                'nft_token_id': nft_instance.nft_token_id,
                'nft_type_id': nft_instance.nft_type.id,
                'owner_user_id': nft_instance.owner.id.hex,
                'purchased_at': nft_instance.purchased_at,
                'reference_id': nft_instance.reference_id,
                'serial_id': nft_instance.serial_id,
                'status': nft_instance.status,
                'created_at': nft_instance.created_at,
            }

        # 以降非NFTの場合
        if nft_type == 1:

            # 無料xenoと無料ヒカルxenoを取得
            unit_nft = XenoNFT_NFTUnitT.objects.filter(
                nft_unit_id=reference_id,
                delete_flg=False).first()

            unit = XenoMaster_UnitM.objects.filter(
                unit_id=unit_nft.unit_id, delete_flg=False).first()

            image_path = None
            if unit_nft.rarity == 22:
                image_path = cls.get_hikaru_image_path_by_unit_class(
                    unit.unit_class)
            else:
                image_path = cls.get_image_path_by_unit_class(
                    unit.unit_class)

            # 無料xenoを必殺技によって目のデザインを変える
            unit_skills = XenoMaster_SkillCardM.objects.filter(
                skill_card_id=unit_nft.special_card_id
            ).first()
            image_path = cls.change_image_path_by_special_body_parts_id(
                image_path, unit_skills.special_body_parts_id)
            return {
                'distribution_source': None,
                'id': None,
                'ipfs_image_uri': None,
                'is_nft': False,
                'local_image_uri1': None,
                'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + image_path,
                'metadata_uri': None,
                'minted_at': None,
                'nft_token_id': None,
                'nft_type_id': 1,
                'owner_user_id': user.id.hex,
                'purchased_at': None,
                'reference_id': unit_nft.nft_unit_id,
                'serial_id': unit_nft.serial_id,
                'status': 'OPEN',
                'created_at': unit_nft.create_time,
            }
        # weapon
        if nft_type == 2:

            weapon_nft = XenoNFT_NFTWeaponT.objects.filter(
                nft_weapon_id=reference_id, rarity__in=[1, 2], delete_flg=False).first()

            return {
                'distribution_source': None,
                'id': None,
                'ipfs_image_uri': None,
                'is_nft': False,
                'local_image_uri1': None,
                'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + '/weapon/wk01_weaponmkt_%08d.png' % weapon_nft.weapon_id,
                'metadata_uri': None,
                'minted_at': None,
                'nft_token_id': None,
                'nft_type_id': 2,
                'owner_user_id': user.id.hex,
                'purchased_at': None,
                'reference_id': weapon_nft.nft_weapon_id,
                'serial_id': weapon_nft.serial_id,
                'status': 'OPEN',
                'created_at': weapon_nft.create_time,
            }
        # charm
        if nft_type == 3:

            charm_nft = XenoNFT_NFTCharmT.objects.filter(
                nft_charm_id=reference_id, rarity__in=[1, 2], delete_flg=False).first()

            return {
                'distribution_source': None,
                'id': None,
                'ipfs_image_uri': None,
                'is_nft': False,
                'local_image_uri1': None,
                'local_image_uri2': settings.NFT_IMAGE_CDN_URI_PREFIX + '/charm/wk01_charmmkt_%08d.png' % charm_nft.charm_id,
                'metadata_uri': None,
                'minted_at': None,
                'nft_token_id': None,
                'nft_type_id': 3,
                'owner_user_id': user.id.hex,
                'purchased_at': None,
                'reference_id': charm_nft.nft_charm_id,
                'serial_id': charm_nft.serial_id,
                'status': 'OPEN',
                'created_at': charm_nft.create_time,
            }
        # nft-box
        if nft_type == 5:
            box_qs = XenoShared_UserTreasureChestT.objects.using(user.game_user_id).filter(
                user_treasure_chest_id=reference_id,
                delete_flg=False,
                type__in=[1, 4, 5],
                status=1
            ).first()

            return {
                'box_type': box_qs.type,
                'user_treasure_chest_id': box_qs.user_treasure_chest_id,
                'box_expire_time': box_qs.expire_time,
                'distribution_source': None,
                'id': None,
                'ipfs_image_uri': None,
                'is_nft': False,
                'local_image_uri1': None,
                'local_image_uri2': None,
                'metadata_uri': None,
                'minted_at': None,
                'nft_token_id': None,
                'nft_type_id': 5,
                'owner_user_id': user.id.hex,
                'purchased_at': None,
                'reference_id': None,
                'serial_id': None,
                'status': 'OPEN',
                'created_at': box_qs.create_time,
            }

        return None
