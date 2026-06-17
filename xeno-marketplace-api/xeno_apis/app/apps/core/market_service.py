from django.conf import settings
from typing import TypedDict
from apps.core.exceptions import *
from apps.portal_api.models import *
from apps.core import *
from django.db import transaction
from django.db.models import Q
from decimal import ROUND_UP, Decimal
from django.utils import timezone
import datetime
import copy


class MarketService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def sell(cls, *, nft_id: int, selling_price: Decimal, **kwargs):
        '''NFT出品'''
        with transaction.atomic():
            user = UserService.get(**kwargs)
            if not isinstance(selling_price, Decimal):
                selling_price = Decimal(str(selling_price))

            nft: NFT = user.nft_set.filter(
                id=nft_id, status=NFT.Status.OPEN, is_nft=True).select_for_update().first()
            
            # NFTがない
            if nft is None:
                raise NFTNotFoundException(
                    'No NFTs available for listing found.')

            # NFT Listing 進行中
            if NFTListing.objects.filter(nft=nft).exists():
                raise MarketDuplicateNFTException()
            
            # 出品制御フラグ
            if user.exhibit_control_flag == 0:
                # NFT購入時、出品2週間制限
                if nft.purchased_at is not None and timezone.now() - nft.purchased_at < datetime.timedelta(days=14):
                    raise MarketPrematureListingException()
                # NFT付与時、出品2週間制限
                if timezone.now() - nft.created_at < datetime.timedelta(days=14):
                    raise MarketPrematureListingException()

            # BOT対策
            if NFTListingHistory.objects.filter(
                    user=user,
                    created_at__gte=timezone.now() - datetime.timedelta(seconds=0),  # 制限無し
                    status=NFTListingHistory.Status.LIST).exists():
                raise AccessLimitationException()

            if selling_price < Decimal(str(settings.MARKET_LISTING_MINIMUM_AMOUNT)):
                raise MarketMinimumSellPriceLimitException(
                    f'{selling_price} {settings.MARKET_LISTING_MINIMUM_AMOUNT}')

            token = Token.objects.get(token_code=Token.Code.EPOp)

            nft.status = NFT.Status.LISTING
            nft.save()

            nft_listing = NFTListing.objects.create(
                nft=nft,
                token=token,
                selling_price=selling_price,
            )

            NFTListingHistory.objects.create(
                nft_listing_id=nft_listing.id,
                nft=nft_listing.nft,
                user=nft_listing.nft.owner,
                token=nft_listing.token,
                selling_price=nft_listing.selling_price,
                status=NFTListingHistory.Status.LIST
            )

            return nft_listing

    @classmethod
    def update(cls, *, nft_id: int, selling_price: Decimal, **kwargs):
        '''NFT出品情報変更'''
        with transaction.atomic():
            user = UserService.get(**kwargs)
            if not isinstance(selling_price, Decimal):
                selling_price = Decimal(str(selling_price))

            # BOT対策
            if NFTListingHistory.objects.filter(
                    user=user,
                    created_at__gte=timezone.now() - datetime.timedelta(seconds=0),  # 制限無し
                    status=NFTListingHistory.Status.PRICE_CHANGE).exists():
                raise AccessLimitationException()

            nft = NFT.objects.filter(pk=nft_id).select_for_update().first()
            if nft is None or nft.status != NFT.Status.LISTING or nft.owner != user:
                raise NFTNotFoundException('No NFTs found for price update.')

            if selling_price < Decimal(str(settings.MARKET_LISTING_MINIMUM_AMOUNT)):
                raise MarketMinimumSellPriceLimitException()

            nft_listing = NFTListing.objects.filter(
                nft=nft).select_for_update().first()
            if nft_listing is None:
                raise MarketListingNFTNotFoundException()

            nft_listing.selling_price = selling_price
            nft_listing.save()

            return NFTListingHistory.objects.create(
                nft_listing_id=nft_listing.id,
                nft=nft_listing.nft,
                user=nft_listing.nft.owner,
                token=nft_listing.token,
                selling_price=nft_listing.selling_price,
                status=NFTListingHistory.Status.PRICE_CHANGE)

    @classmethod
    def revoke(cls, nft_id: int, **kwargs):
        '''NFT出品取り消し'''
        with transaction.atomic():
            user = UserService.get(**kwargs)

            # BOT対策
            if NFTListingHistory.objects.filter(
                    user=user,
                    created_at__gte=timezone.now() - datetime.timedelta(seconds=0),  # 制限無し
                    status=NFTListingHistory.Status.REVOKE).exists():
                raise AccessLimitationException()

            nft = NFT.objects.filter(pk=nft_id).select_for_update().first()
            if nft is None or nft.status != NFT.Status.LISTING or nft.owner != user:
                raise NFTNotFoundException(
                    'No NFTs found for listing cancellation.')
            nft.status = NFT.Status.OPEN
            nft.save()

            nft_listing = NFTListing.objects.filter(
                nft=nft).select_for_update().first()
            if nft_listing is None:
                raise MarketListingNFTNotFoundException()

            NFTListingHistory.objects.create(
                nft_listing_id=nft_listing.id,
                nft=nft_listing.nft,
                user=nft_listing.nft.owner,
                token=nft_listing.token,
                selling_price=nft_listing.selling_price,
                status=NFTListingHistory.Status.REVOKE
            )

            nft_listing.delete()

    @classmethod
    def buy(cls, *, nft_id: int, price: Decimal, **kwargs):
        user = UserService.get(**kwargs)

        # BOT対策
        if NFTListingHistory.objects.filter(
                user=user,
                created_at__gte=timezone.now() - datetime.timedelta(seconds=5),
                status=NFTListingHistory.Status.BUY).exists():
            raise AccessLimitationException()

        original_nft: NFT = None

        # NFTのステータスをPURCHASINGにする
        with transaction.atomic():
            nft = NFT.objects.filter(pk=nft_id).select_for_update().first()
            if nft is None or nft.status != NFT.Status.LISTING:
                raise NFTNotFoundException('No purchasable NFTs found.')
            if nft.owner == user:
                raise MarketPurchaseAuthorityException(
                    'You cannot purchase an NFT of which you are the owner.')
                
            original_nft = copy.deepcopy(nft)
            nft.status = NFT.Status.PURCHASING
            nft.save()

        try:
            nft: NFT = None
            nft_trade: NFTTrade = None
            nft_seller_payment: NFTSellerPayment = None

            with transaction.atomic():
                try:
                    nft = NFT.objects.filter(
                        pk=nft_id, status=NFT.Status.PURCHASING).select_for_update().first()
                    nft_listing = NFTListing.objects.filter(
                        nft=nft).select_for_update().first()
                except NFT.DoesNotExist:
                    raise NFTNotFoundException('No purchasable NFTs found.')
                except NFTListing.DoesNotExist:
                    raise MarketListingNFTNotFoundException()

                seller_user = nft.owner
                if not isinstance(price, Decimal):
                    price = Decimal(str(price))

                # 出品NFTの金額と購入金額が異なる
                if nft_listing.selling_price != price:
                    raise MarketConditionsDoNotmatchException()

                # 手数料計算
                try:
                    marketpalce_fee = MarketplaceFee.objects.get(
                        status=MarketplaceFee.Status.ACTIVE)
                except MarketplaceFee.MultipleObjectsReturned:
                    raise XenoException(
                        'Multiple MarketplaceFee.ACTIVE returned.')
                except MarketplaceFee.DoesNotExist:
                    raise XenoException('Active MarketplaceFee not found.')

                fee = Decimal(price * ((marketpalce_fee.royalities + marketpalce_fee.trade_fee) / 100)
                              ).quantize(Decimal('0.00'), rounding=ROUND_UP)

                token_epop = Token.objects.get(token_code=Token.Code.EPOp)

                nft_trade = NFTTrade.objects.create(
                    nft_listing_id=nft_listing.id,
                    nft=nft_listing.nft,
                    seller_user=seller_user,
                    buyer_user=user,
                    price=nft_listing.selling_price,
                    royalities=marketpalce_fee.royalities,
                    trade_fee=fee,
                    marketplace_fee=marketpalce_fee,
                    token=token_epop)

                UserBalanceService.use_token(
                    user=user, token_id=token_epop.id, amount=price, cashflow_type=Cashflow.Type.USED)

                nft.owner = user
                nft.purchased_at = timezone.now()
                nft.status = NFT.Status.OPEN
                nft.save()

                # 手数料計算
                try:
                    marketpalce_fee = MarketplaceFee.objects.get(
                        status=MarketplaceFee.Status.ACTIVE)
                except MarketplaceFee.MultipleObjectsReturned:
                    raise XenoException(
                        'Multiple MarketplaceFee.ACTIVE returned.')
                except MarketplaceFee.DoesNotExist:
                    raise XenoException(
                        'Active MarketplaceFee not found.')

                fee = Decimal(price * ((marketpalce_fee.royalities + marketpalce_fee.trade_fee) / 100)
                              ).quantize(Decimal('0.00'), rounding=ROUND_UP)

                # 売り手
                NFTListingHistory.objects.create(
                    nft_listing_id=nft_listing.id,
                    nft=nft_listing.nft,
                    user=seller_user,
                    token=nft_listing.token,
                    selling_price=nft_listing.selling_price,
                    status='SELL'
                )

                # 買い手
                NFTListingHistory.objects.create(
                    nft_listing_id=nft_listing.id,
                    nft=nft_listing.nft,
                    user=user,
                    token=nft_listing.token,
                    selling_price=nft_listing.selling_price,
                    status='BUY'
                )

                nft_seller_payment = NFTSellerPayment.objects.create(
                    nft_trade=nft_trade,
                    amount=nft_trade.price - fee,
                    token=nft_trade.token,
                    payment_status=NFTSellerPayment.Status.CONFIRMING)

                network = Network.objects.get(pk=settings.BSC_NETWORK_ID)

                # 未処理でレコードを作成し、バッチで仮想通貨送金処理を行う
                NFTSellersPaymentNetwork.objects.create(
                    nft_seller_payment=nft_seller_payment,
                    status=NFTSellersPaymentNetwork.Status.PENDING,
                    network=network,
                    from_address=nft_trade.buyer_user.wallet_address,
                    to_address=nft_trade.seller_user.wallet_address,
                    transaction_fee=0,
                    fee_token_id=5  # USDT
                )

                nft_listing.delete()

                return nft
        except Exception as e:
            print(e)
            if nft is not None:
                original_nft.save()

            if nft_trade is not None:
                nft_trade.save()

            if nft_seller_payment is not None:
                nft_seller_payment.payment_status = NFTSellerPayment.Status.FAILURE
                nft_seller_payment.save()

            raise e

    class ListType(TypedDict):
        nft_type_id: int

    @classmethod
    def list_queryset(cls, *, nft_type_id=None, price_min=None, price_max=None, order: str = None, **kwargs):
        if type(price_min) is list:
            price_min = price_min = min([int(i) for i in price_min])
        else:
            price_min = int(price_min) if price_min else None

        if type(price_max) is list:
            price_max = price_max = max([int(i) for i in price_max])
        else:
            price_max = int(price_max) if price_max else None

        qs = NFTListing.objects.filter(nft__owner__status='active')

        if order is not None:
            qs = qs.order_by(*order)
        else:
            qs = qs.order_by('-created_at')

        if nft_type_id:
            if type(nft_type_id) is list:
                qs = qs.filter(nft__nft_type_id__in=nft_type_id)
            else:
                qs = qs.filter(nft__nft_type_id=nft_type_id)
        if price_min:
            qs = qs.filter(selling_price__gte=price_min)
        if price_max:
            qs = qs.filter(selling_price__lte=price_max)

        master_filter_args = []
        nft_filter_args = []

        master_filters = {}
        nft_filters = {}

        reference_ids = None

        if nft_type_id == 1:  # XENO
            unit_class = kwargs.get('class')
            rarity = kwargs.get('rarity')
            level_min = kwargs.get('level_min')
            level_max = kwargs.get('level_max')
            earn_level_min = kwargs.get('earn_level_min')
            earn_level_max = kwargs.get('earn_level_max')
            charge_min = kwargs.get('charge_min')
            charge_max = kwargs.get('charge_max')
            special_collaboration = kwargs.get('special_collaboration')
            special_skill = kwargs.get('special_skill')
            passive_skill_1 = kwargs.get('passive_skill_1')
            passive_skill_2 = kwargs.get('passive_skill_2')
            special_skill_level_min = kwargs.get('special_skill_level_min')
            special_skill_level_max = kwargs.get('special_skill_level_max')
            passive_skill_1_level_min = kwargs.get('passive_skill_1_level_min')
            passive_skill_1_level_max = kwargs.get('passive_skill_1_level_max')
            passive_skill_2_level_min = kwargs.get('passive_skill_2_level_min')
            passive_skill_2_level_max = kwargs.get('passive_skill_2_level_max')
            body_parts = None

            # Special Collaboration
            if special_collaboration:
                filters = []
                if '2' in special_collaboration:  # ヒカル
                    filters.append(Q(rarity__in=[20, 21]) & Q(body_parts__in=[911, 922]))
                if '3' in special_collaboration:  # メイウェザー
                    filters.append(Q(rarity=20) & Q(body_parts=910))
                if '4' in special_collaboration:  # パッキャオ
                    filters.append(Q(rarity__in=[20, 21]) & Q(body_parts=920))
                if '5' in special_collaboration:  # ブレイキングダウンコラボ
                    filters.append(Q(rarity=21) & Q(body_parts=921))

                if len(filters) > 0:
                    special_collaboration_filters = filters.pop()
                    for filter in filters:
                        special_collaboration_filters |= filter
                    master_filter_args.append(special_collaboration_filters)

            if unit_class:
                master_filters['unit_class__in'] = unit_class
            if rarity:
                nft_filters['rarity__in'] = rarity
            if level_min:
                nft_filters['level__gte'] = min([int(i) for i in level_min])
            if level_max:
                nft_filters['level__lte'] = max([int(i) for i in level_max])
            if earn_level_min:
                nft_filters['earn_level__gte'] = min(
                    [int(i) for i in earn_level_min])
            if earn_level_max:
                nft_filters['earn_level__lte'] = max(
                    [int(i) for i in earn_level_max])
            # if charge_min:
            #     nft_filters['level__gte'] = min([int(i) for i in level_min])
            if charge_max:
                master_filters['token_limit__lte'] = max(
                    [int(i) for i in charge_max])
            if body_parts:
                master_filters['body_parts__in'] = body_parts
            if special_skill:
                nft_filters['special_card_id__in'] = special_skill
            if passive_skill_1:
                nft_filter_args.append(Q(passive_id_1__in=passive_skill_1))
            if passive_skill_2:
                nft_filter_args.append(Q(passive_id_2__in=passive_skill_2))
            if special_skill_level_min:
                nft_filters['special_level__gte'] = min(
                    [int(i) for i in special_skill_level_min])
            if special_skill_level_max:
                nft_filters['special_level__lte'] = max(
                    [int(i) for i in special_skill_level_max])
            if passive_skill_1_level_min:
                passive_skill_1_level_min = min([int(i) for i in passive_skill_1_level_min])
                nft_filter_args.append(Q(passive_id_1_level__gte=passive_skill_1_level_min))
            if passive_skill_1_level_max:
                passive_skill_1_level_max = max([int(i) for i in passive_skill_1_level_max])
                nft_filter_args.append(Q(passive_id_1_level__lte=passive_skill_1_level_max))
            if passive_skill_2_level_min:
                passive_skill_2_level_min = min([int(i) for i in passive_skill_2_level_min])
                nft_filter_args.append(Q(passive_id_2_level__gte=passive_skill_2_level_min))
            if passive_skill_2_level_max:
                passive_skill_2_level_max = max([int(i) for i in passive_skill_2_level_max])
                nft_filter_args.append(Q(passive_id_2_level__lte=passive_skill_2_level_max))

            if not any(master_filters) and not any(nft_filters) and len(master_filter_args) == 0 and len(nft_filter_args) == 0:
                return qs

            # コラボやトークン残数でのフィルターの場合
            if any(master_filters) or len(master_filter_args) > 0:
                master_qs = XenoMaster_UnitM.objects.filter(
                    *master_filter_args,
                    **master_filters).values_list('unit_id')
                # print('master_qs', master_qs.query)

                unit_ids = list(map(lambda x: x[0], master_qs))
                nft_filters['unit_id__in'] = unit_ids if len(unit_ids) > 0 else [0]

            # 通常フィルターの場合
            if any(nft_filters) or len(nft_filter_args) > 0:
                nft_qs = XenoNFT_NFTUnitT.objects.filter(
                    *nft_filter_args,
                    **nft_filters).values_list('nft_unit_id')

                # print(nft_qs.query)
                nft_unit_ids = list(map(lambda x: x[0], nft_qs))

                # TODO：根本的にフィルターを修正する必要がある
                # G5Sのキャラはデータ上G1になっているが、G5でフィルターヒットさせる対応
                special_master_qs = XenoMaster_UnitM.objects.filter(
                    Q(rarity__in=[20]) & Q(body_parts__in=[922])).values_list('unit_id')
                special_master_ids = list(map(lambda x: x[0], special_master_qs))
                special_unit_qs = XenoNFT_NFTUnitT.objects.filter(
                    unit_id__in=special_master_ids).values_list('nft_unit_id')
                special_unit_ids = list(map(lambda x: x[0], special_unit_qs))
                # 条件:
                #   1：URLパラメータにレアリティが設定されている場合
                #   2：コラボでヒカルが選択されていない場合
                if rarity and ((special_collaboration is not None and '2' not in special_collaboration) or special_collaboration is None):
                    if '15' in rarity:
                        # G5フィルター時に追加
                        nft_unit_ids += special_unit_ids
                    elif '11' in rarity and '15' not in rarity:
                        # G5のフィルターがない。かつG1のフィルター時に削除
                        nft_unit_ids = [x for x in nft_unit_ids if x not in special_unit_ids]

                reference_ids = nft_unit_ids if len(nft_unit_ids) > 0 else [0]
        elif nft_type_id == 2:  # WEAPON
            unit_class = kwargs.get('class')
            rarity = kwargs.get('rarity')
            effect = kwargs.get('effect')

            if effect:
                weapon_fix_passive = XenoMaster_WeaponFixPassiveM.objects.filter(
                    passive_id__in=effect)
            else:
                weapon_fix_passive = None

            if unit_class:
                master_filters['unit_class__in'] = unit_class
            if rarity:
                nft_filters['rarity__in'] = rarity
            if weapon_fix_passive:
                master_filters['weapon_id__in'] = [
                    i.weapon_id for i in weapon_fix_passive]

            if not any(master_filters) and not any(nft_filters):
                return qs

            if any(master_filters):
                master_qs = XenoMaster_WeaponM.objects.filter(
                    **master_filters).values_list('weapon_id')
                weapon_ids = list(map(lambda x: x[0], master_qs))
                nft_filters['weapon_id__in'] = weapon_ids if len(weapon_ids) > 0 else [
                    0]

            if any(nft_filters):
                nft_qs = XenoNFT_NFTWeaponT.objects.filter(
                    **nft_filters).values_list('nft_weapon_id')
                nft_weapon_ids = list(map(lambda x: x[0], nft_qs))
                reference_ids = nft_weapon_ids if len(
                    nft_weapon_ids) > 0 else [0]
        elif nft_type_id == 3:  # CHARM
            rarity = kwargs.get('rarity')
            charm_kind = kwargs.get('parts')
            charm_set_id = kwargs.get('series')

            if rarity:
                nft_filters['rarity__in'] = rarity
            if charm_kind:
                master_filters['charm_kind__in'] = charm_kind
            if charm_set_id:
                master_filters['charm_set_id__in'] = charm_set_id

            if not any(master_filters) and not any(nft_filters):
                return qs

            if any(master_filters):
                master_qs = XenoMaster_CharmM.objects.filter(
                    **master_filters).values_list('charm_id')
                charm_ids = list(map(lambda x: x[0], master_qs))
                nft_filters['charm_id__in'] = charm_ids if len(charm_ids) > 0 else [
                    0]

            if any(nft_filters):
                nft_qs = XenoNFT_NFTCharmT.objects.filter(
                    **nft_filters).values_list('nft_charm_id')
                nft_charm_ids = list(map(lambda x: x[0], nft_qs))
                reference_ids = nft_charm_ids if len(
                    nft_charm_ids) > 0 else [0]
        elif nft_type_id == 4:  # NFT_ART
            rarity = kwargs.get('rarity')
            head = kwargs.get('head')
            face = kwargs.get('face')
            eye = kwargs.get('eye')

            if rarity:
                master_filters['rarity__in'] = rarity
            if head:
                master_filters['head__in'] = head
            if face:
                master_filters['face__in'] = face
            if eye:
                master_filters['eye__in'] = eye

            if any(master_filters):
                master_qs = XenoMaster_NFTArtM.objects.filter(
                    **master_filters).values_list('nft_art_id')
                nft_art_ids = list(map(lambda x: x[0], master_qs))
                nft_filters['art_id__in'] = nft_art_ids if len(
                    nft_art_ids) > 0 else [0]

            if any(nft_filters):
                nft_qs = XenoNFT_NFTArtT.objects.filter(
                    **nft_filters).values_list('nft_art_id')
                nft_art_ids = list(map(lambda x: x[0], nft_qs))
                reference_ids = nft_art_ids if len(nft_art_ids) > 0 else [0]
        else:
            return qs

        if reference_ids is not None:
            qs = qs.filter(nft__reference_id__in=reference_ids)

        return qs
