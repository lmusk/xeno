from django.conf import settings
from typing import TypedDict, Unpack
from apps.core import *
from apps.core.exceptions import *
from django.db import transaction
from apps.portal_api.models import *
from apps.core.esw_nft_sale_service import ESWNFTSaleService
from typing import Dict
from decimal import *
from django.core.exceptions import ObjectDoesNotExist, ValidationError, ObjectDoesNotExist
import random

class ESWTicketService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get(cls, esw_ticket_id: str, **kwargs) -> ESWTicketUserBalance:
        '''チケット残数'''
        try:

            user = UserService.get(**kwargs)
            ticket_user_balance = ESWTicketUserBalance.objects.get(
                user_id=user.id, esw_ticket_id=esw_ticket_id)
        except ObjectDoesNotExist:
            ticket_user_balance = None

        return ticket_user_balance

    @classmethod
    def use_ticket(cls, esw_ticket_id: int, esw_nft_sale_package_id: int, **kwargs) -> Dict:
        '''チケット消費'''

        if esw_ticket_id is None:
            raise ParameterValidationException(key='esw_ticket_id')
        if esw_nft_sale_package_id is None:
            raise ParameterValidationException(
                'esw_nft_sale_package_id is required.')

        with transaction.atomic():
            user = UserService.get(**kwargs)
            
            # チケット残高チェック
            esw_ticket_user_balance = cls.get(
                esw_ticket_id=esw_ticket_id, **kwargs)
            if esw_ticket_user_balance.balance is None or esw_ticket_user_balance.balance <= 0:
                raise UserTicketBalanceRequestInvalidException()

            esw_nft_sale_package = ESWNFTSaleService.get_nft_sale_package(
                esw_nft_sale_package_id=esw_nft_sale_package_id)

            # セール開催中チェック
            esw_nft_sale = ESWNFTSaleService.get_nft_sale(
                esw_nft_sale_id=esw_nft_sale_package.esw_nft_sale.id)
            if not esw_nft_sale.is_active():
                raise SaleOpenRequestInvalidException()

            # パッケージに紐づくコンテンツを取得 
            esw_nft_sale_package_contents = ESWNFTSalePackageContent.objects.filter(
                esw_nft_sale_package_id=esw_nft_sale_package_id)
            
            # 抽選
            selected_nft_sale_package_content = ESWNFTSaleService.random_content_select(
                esw_nft_sale_package_contents)

            # 詳細アイテム確定
            selected_nft_sale_package_content_detail = ESWNFTSaleService.select_random_detail_with_stock(
                selected_nft_sale_package_content)

            # チケット消費履歴追加
            ticket = cls.get_ticket(esw_ticket_id=esw_ticket_id)
            ticket_exchange = ESWTicketExchange.objects.create(
                exchange_division=ESWTicketExchange.Division.USED,
                user=user,
                esw_ticket=ticket,
                esw_nft_sale_package=esw_nft_sale_package,
                amount=1,
                balance=esw_ticket_user_balance.balance
            )

            # チケット消費
            cls.decrement_user_ticket_balance(user, esw_ticket_id)

            # 残数消費
            ESWNFTSaleService.decrement_stock_for_selected_detail(
                selected_nft_sale_package_content_detail)

            # NFTの付与
            # NFTを生成する
            # GENESIS シリアルナンバーの生成
            detail_id = selected_nft_sale_package_content_detail.id
            serial_number = ""
            
            # アリスGENESIS A
            if(detail_id == 1 or detail_id == 10 or detail_id == 48):
                
                numbers = list(range(1, 41))
                image_path_id = 1
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                
            # アリスGENESIS B
            elif(detail_id == 2 or detail_id == 11):
                numbers = list(range(1, 41))
                image_path_id = 2
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                
            # アリスGENESIS C
            elif(detail_id == 3 or detail_id == 12):
                numbers = list(range(1, 41))
                image_path_id = 3
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                
            
            # アマテラスGENESIS A
            elif(detail_id == 4 or detail_id == 13 or detail_id == 49):
                numbers = list(range(1, 41))
                image_path_id = 4
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                 
            # アマテラスGENESIS B
            elif(detail_id == 5 or detail_id == 14):
                numbers = list(range(1, 41))
                image_path_id = 5
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                 
            # アマテラスGENESIS C
            elif(detail_id == 6 or detail_id == 15):
                numbers = list(range(1, 41))
                image_path_id = 6
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                
            # カミムスビGENESIS A
            elif(detail_id == 7 or detail_id == 16 or detail_id == 50):
                numbers = list(range(1, 41))
                image_path_id = 7
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                
            # カミムスビGENESIS B
            elif(detail_id == 8 or detail_id == 17):
                numbers = list(range(1, 41))
                image_path_id = 8
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
                
            # カミムスビGENESIS C
            elif(detail_id == 9 or detail_id == 18):
                numbers = list(range(1, 41))
                image_path_id = 9
                selected_number = cls.random_select(cls, numbers, image_path_id)

                # 戻り値が存在したらシリアルナンバーとする
                if selected_number is not None:
                    serial_number = str(selected_number)
                else :
                    serial_number = ""
            
            nft = ESWNFT.objects.create(
                name=selected_nft_sale_package_content_detail.name,
                name_en=selected_nft_sale_package_content_detail.name_en,
                serial_id=selected_nft_sale_package_content_detail.name+'#'+serial_number,
                owner=user,
                image_path=selected_nft_sale_package_content_detail.image_path,
            )
            
            ESWNFTSalePurchaseContent.objects.create(
                purchases_division=ESWNFTSalePurchaseContent.Division.TICKET_EXCHANGE,
                esw_ticket_exchange=ticket_exchange,
                esw_nft=nft,
                esw_nft_sale_package_content_id=selected_nft_sale_package_content['id']
            )

            ticket_exchange.exchange_status = ESWTicketExchange.Status.SUCCESS
            ticket_exchange.save()
            
            return nft

    @classmethod
    def decrement_user_ticket_balance(cls, user: User, esw_ticket_id: str):
        try:
            # 特定のユーザーとチケットに関連するTicketUserBalanceレコードを取得
            balance_record = ESWTicketUserBalance.objects.get(
                user=user, esw_ticket_id=esw_ticket_id)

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
    def get_ticket(cls, esw_ticket_id: int):
        try:
            ticket = ESWTicket.objects.get(id=esw_ticket_id)

            return ticket

        except ESWTicket.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "Ticket with the provided ID does not exist.")
    
    
    def random_select(cls, numbers, image_path_id):
        # リストが空の場合、Noneを返す
        if not numbers:
            return None
        
        # ランダムなインデックスを選択
        random_index = random.randint(0, len(numbers) - 1)
        
        # ランダムに選択された数字を取得
        selected_number = numbers[random_index]
        
        # 再起的に過去の排出結果をみて選択したい
        already_out_serial = cls.already_out_serial_list(selected_number, image_path_id)
        
        # 再起処理
        if(already_out_serial):
            cls.random_select(numbers, image_path_id)
        else :
            return selected_number
        
        
    def already_out_serial_list(number, image_path_id):
        
        # imagePathからジェネシスの種類を特定する(苦渋の決断)
        genesis_list = ESWNFT.objects.filter(image_path=image_path_id)
        
        # forループでserial_idを取得
        for genesis in genesis_list:
            if(genesis.serial_id == number): 
                return True
        
        return False