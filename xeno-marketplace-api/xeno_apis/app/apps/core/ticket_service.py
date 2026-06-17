from django.conf import settings
from typing import TypedDict, Unpack
from apps.core import *
from apps.core.exceptions import *
from django.db import transaction
from apps.portal_api.models import *
from apps.core.nft_sale_service import NFTSaleService
from typing import Dict
from decimal import *
from django.core.exceptions import ObjectDoesNotExist, ValidationError, ObjectDoesNotExist


class TicketService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get(cls, ticket_id: str, **kwargs) -> TicketUserBalance:
        '''チケット残数'''
        try:

            user = UserService.get(**kwargs)
            ticket_user_balance = TicketUserBalance.objects.get(
                user_id=user.id, ticket_id=ticket_id)
        except ObjectDoesNotExist:
            ticket_user_balance = None

        return ticket_user_balance

    @classmethod
    def use_ticket(cls, ticket_id: int, nft_sale_package_id: int, **kwargs) -> Dict:
        '''チケット消費'''

        if ticket_id is None:
            raise ParameterValidationException(key='ticket_id')
        if nft_sale_package_id is None:
            raise ParameterValidationException(
                'nft_sale_package_id is required.')

        with transaction.atomic():
            user = UserService.get(**kwargs)

            if user.game_user_id is None:
                raise ParameterValidationException(
                    'game_user_id is required.')

            # チケット残高チェック
            ticket_user_balance = cls.get(
                ticket_id=ticket_id, **kwargs)
            if ticket_user_balance.balance is None or ticket_user_balance.balance == 0:
                raise UserTicketBalanceRequestInvalidException()

            nft_sale_package = NFTSaleService.get_nft_sale_package(
                nft_sale_package_id=nft_sale_package_id)

            # セール開催中チェック
            nft_sale = NFTSaleService.get_nft_sale(
                nft_sale_id=nft_sale_package.nft_sale.id)
            if not nft_sale.is_active():
                raise SaleOpenRequestInvalidException()

            nft_sale_package_contents = NFTSalePackageContent.objects.filter(
                nft_sale_package_id=nft_sale_package_id)

            # 抽選（例：xenoやcharm単位）
            selected_nft_sale_package_content = NFTSaleService.random_content_select(
                nft_sale_package_contents)

            # 詳細アイテム確定（例：グラップラーや龍の指輪単位）
            selected_nft_sale_package_content_detail = NFTSaleService.select_random_detail_with_stock(
                selected_nft_sale_package_content)

            # チケット消費履歴追加
            ticket = cls.get_ticket(ticket_id=ticket_id)
            ticket_exchange = TicketExchange.objects.create(
                exchange_division=TicketExchange.Division.USED,
                user=user,
                ticket=ticket,
                nft_sale_package=nft_sale_package,
                amount=nft_sale_package.price,
                balance=ticket_user_balance.balance
            )

            # チケット消費
            cls.decrement_user_ticket_balance(user, ticket_id)

            # 残数消費
            NFTSaleService.decrement_stock_for_selected_detail(
                selected_nft_sale_package_content_detail)

            purchase_nft_response = None
            purchase_nftbox_response = None
            nft = None

            # NFTの付与
            if selected_nft_sale_package_content['nft_type_id'] == 5:
                try:
                    purchase_nftbox_response = GameAPI.purchase_nft_box(
                        game_user_id=user.game_user_id,
                        campaign_id=selected_nft_sale_package_content_detail.campaign_id,
                        campaign_setting_id=selected_nft_sale_package_content_detail.campaign_setting_id)
                    if purchase_nftbox_response['status'] != 0:
                        raise UserNFTPurchaseException(
                            "GameAPI:: Purchase NFT fail")
                except:
                    raise UserNFTPurchaseException(
                        "GameAPI:: Purchase NFT fail")

                NFTSalePurchaseContent.objects.create(
                    purchases_division=NFTSalePurchaseContent.Division.TICKET_EXCHANGE,
                    ticket_exchange=ticket_exchange,
                    nft_type_id=5,
                    reference_id=purchase_nftbox_response['userTreasureChestId'],
                    nft_sale_package_content_id=selected_nft_sale_package_content['id']
                )
                nft = NFTService.get_nft(
                    reference_id=purchase_nftbox_response['userTreasureChestId'], nft_type=5, user=user)
            else:
                try:
                    purchase_nft_response = GameAPI.purchase_nft(
                        game_user_id=user.game_user_id,
                        campaign_id=selected_nft_sale_package_content_detail.campaign_id,
                        campaign_setting_id=selected_nft_sale_package_content_detail.campaign_setting_id)
                    if purchase_nft_response['status'] != 0:
                        raise UserNFTPurchaseException(
                            "GameAPI:: Purchase NFT fail")
                except:
                    raise UserNFTPurchaseException(
                        "GameAPI:: Purchase NFT fail")
                NFTSalePurchaseContent.objects.create(
                    purchases_division=NFTSalePurchaseContent.Division.TICKET_EXCHANGE,
                    ticket_exchange=ticket_exchange,
                    nft_type_id=purchase_nft_response['nftType'],
                    reference_id=purchase_nft_response['referenceId'],
                    nft_sale_package_content_id=selected_nft_sale_package_content['id']
                )
                nft = NFTService.get_nft(
                    reference_id=purchase_nft_response['referenceId'],
                    nft_type=purchase_nft_response['nftType'],
                    user=user)

            ticket_exchange.exchange_status = TicketExchange.Status.SUCCESS
            ticket_exchange.save()
            return nft

    @classmethod
    def decrement_user_ticket_balance(cls, user: User, ticket_id: str):
        try:
            # 特定のユーザーとチケットに関連するTicketUserBalanceレコードを取得
            balance_record = TicketUserBalance.objects.get(
                user=user, ticket_id=ticket_id)

            # balanceが1以上の場合、そのbalanceを-1して更新
            if balance_record.balance > 0:
                balance_record.balance -= 1
                balance_record.save()
            else:
                # balanceが0以下の場合は、エラーを送出する
                raise ValidationError(
                    "No balance left for the given user and ticket.")
        except TicketUserBalance.DoesNotExist:
            # 特定のユーザーとチケットに関連するTicketUserBalanceが存在しない場合は、エラーを送出する
            raise ValidationError(
                "No TicketUserBalance record found for the given user and ticket.")

    @classmethod
    def get_ticket(cls, ticket_id: int):
        try:
            ticket = Ticket.objects.get(id=ticket_id)

            return ticket

        except Ticket.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "Ticket with the provided ID does not exist.")
