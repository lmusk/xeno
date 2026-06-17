from django.conf import settings
from apps.core import *
from apps.core.exceptions import *
from apps.portal_api.models import *
from django.db import transaction
from decimal import *
from django.core.exceptions import ObjectDoesNotExist
import random
from typing import List, Dict
from django.db.models import Q, OuterRef, Subquery
from django.core.exceptions import ObjectDoesNotExist, ValidationError, ObjectDoesNotExist
from django.db.models import Sum, F, Max
from django.utils import timezone


class ESWNFTSaleService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get(cls, esw_nft_sale_package_id: int) -> ESWNFTSalePackage:
        '''金額'''
        try:
            nft_sale_package = ESWNFTSalePackage.objects.get(
                id=esw_nft_sale_package_id)
        except ObjectDoesNotExist:
            nft_sale_package = None

        return nft_sale_package

    @classmethod
    def buy_package(cls, esw_nft_sale_package_id: int, **kwargs) -> List[Dict]:
        '''パック購入'''

        if esw_nft_sale_package_id is None:
            raise ParameterValidationException(
                'esw_nft_sale_package_id is required.')

        with transaction.atomic():
            user = UserService.get(**kwargs)

            esw_nft_sale_package = cls.get_nft_sale_package(
                esw_nft_sale_package_id=esw_nft_sale_package_id)

            # セール開催中チェック
            esw_nft_sale = ESWNFTSaleService.get_nft_sale(
                esw_nft_sale_id=esw_nft_sale_package.esw_nft_sale.id)
            if not esw_nft_sale.is_active():
                raise SaleOpenRequestInvalidException()

            # token出金 
            user_balance, token_withdrawal = UserBalanceService.use_token(
                user=user, 
                token_id=4, 
                amount=esw_nft_sale_package.price, 
                cashflow_type=Cashflow.Type.USED, 
                platform_id=3
            )
            
            # パック購入履歴追加
            esw_nft_sale_in_app_purchase_history = ESWNFTSaleInAppPurchaseHistory.objects.create(
                esw_nft_sale_package=esw_nft_sale_package,
                token_withdrawal=token_withdrawal,
                user=user,
                amount=esw_nft_sale_package.price
            )

            nfts = []

            # 1回のみ
            if esw_nft_sale_package.id == 1:
                nfts.append(cls._purchase_package(
                    esw_nft_sale_package_id=esw_nft_sale_package.id, 
                    esw_nft_sale_in_app_purchase_history=esw_nft_sale_in_app_purchase_history, 
                    user=user))
            # 10連
            else:
                # NFT 9連ランダム付与
                for i in range(9):
                    nfts.append(cls._purchase_package(
                        esw_nft_sale_package_id=6, 
                        esw_nft_sale_in_app_purchase_history=esw_nft_sale_in_app_purchase_history, 
                        user=user))

                # GENESIS 3タイプからランダム付与
                nfts.append(cls._purchase_package(
                    esw_nft_sale_package_id=esw_nft_sale_package.id, 
                    esw_nft_sale_in_app_purchase_history=esw_nft_sale_in_app_purchase_history, 
                    user=user))

            esw_nft_sale_in_app_purchase_history.status = ESWNFTSaleInAppPurchaseHistory.Status.SUCCESS
            esw_nft_sale_in_app_purchase_history.save()
            return nfts

    @classmethod
    def _purchase_package(cls, esw_nft_sale_package_id: int, esw_nft_sale_in_app_purchase_history: ESWNFTSaleInAppPurchaseHistory, user: User):

        # コンテンツidから取得
        esw_nft_sale_package_contents = ESWNFTSalePackageContent.objects.filter(
            esw_nft_sale_package_id=esw_nft_sale_package_id)
                
        # 抽選
        selected_nft_sale_package_content = cls.random_content_select(
            esw_nft_sale_package_contents)

        # 詳細アイテム確定
        selected_nft_sale_package_content_detail = cls.select_random_detail_with_stock(
            selected_nft_sale_package_content)

        # 残数消費
        cls.decrement_stock_for_selected_detail(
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
            purchases_division=ESWNFTSalePurchaseContent.Division.PURCHASES_PACK,
            esw_nft_sale_in_app_purchase_history=esw_nft_sale_in_app_purchase_history,
            esw_nft=nft,
            esw_nft_sale_package_content_id=selected_nft_sale_package_content['id']
        )

        esw_nft_sale_in_app_purchase_history.status = ESWNFTSaleInAppPurchaseHistory.Status.SUCCESS
        esw_nft_sale_in_app_purchase_history.save()
        return nft
    
    @classmethod
    def get_nft_sale_balances_for_package_content(esw_nft_sale_package_content_id):
        # 与えられたESWNFTSalePackageContent IDに関連するESWNFTSalePackageContentDetailを取得
        details = ESWNFTSalePackageContentDetail.objects.filter(
            esw_nft_sale_package_content_id=esw_nft_sale_package_content_id)

        # 上記で取得した各detailに紐づくESWNFTSaleBalanceを取得
        balances = [ESWNFTSaleBalance.objects.get(
            esw_nft_sale_package_content_detail_id=detail.id) for detail in details]

        return balances

    @classmethod
    def random_content_select(cls, package_contents_data) -> dict:
        package_contents_data_decimal = []

        for item in package_contents_data:
            # それぞれのESWNFTSalePackageContentに関連するESWNFTSalePackageContentDetailを取得
            related_content_details = ESWNFTSalePackageContentDetail.objects.filter(
                esw_nft_sale_package_content=item)

            # それぞれのESWNFTSalePackageContentDetailに関連するNFTSaleBalanceの在庫数を合計
            # 在庫数のレコードがないアイテムはinfにする
            total_balance = sum([ESWNFTSaleBalance.objects.get(esw_nft_sale_package_content_detail=detail).balance if ESWNFTSaleBalance.objects.filter(
                esw_nft_sale_package_content_detail=detail).exists() else float('inf') for detail in related_content_details])

            # 無限の在庫か、在庫が0以上のものだけを考慮
            if total_balance == float('inf') or total_balance > 0:
                package_contents_data_decimal.append({
                    'id': item.id,
                    'probability': Decimal(item.probability) / Decimal('100'),
                    'name': item.name,
                    'esw_nft_sale_package_id': item.esw_nft_sale_package_id,
                    'nft_type_id': item.nft_type_id,
                    'balance': total_balance  # 在庫数もデータに追加
                })

        # 確率に応じてアイテムを選択
        probability_list = [float(item['probability'])
                            for item in package_contents_data_decimal]

        if not probability_list:  # すべてのアイテムの在庫が0の場合（現状あり得ない）
            raise Exception("All items are out of stock.")

        selected_item = random.choices(
            package_contents_data_decimal, weights=probability_list)[0]

        return selected_item

    @classmethod
    def select_random_detail_with_stock(cls, selected_item) -> ESWNFTSalePackageContentDetail:
        # 選択されたitemに関連するESWNFTSalePackageContentDetailを取得
        related_content_details = ESWNFTSalePackageContentDetail.objects.filter(
            esw_nft_sale_package_content=selected_item['id']
        )

        # 在庫が存在するESWNFTSalePackageContentDetailを取得
        details_with_positive_balance = related_content_details.filter(
            eswnftsalebalance__balance__gt=0
        ).distinct()
        
        # 在庫データがないESWNFTSalePackageContentDetailを取得
        details_without_balance = related_content_details.filter(
            ~Q(id__in=Subquery(ESWNFTSaleBalance.objects.filter(
                esw_nft_sale_package_content_detail=OuterRef('id')).values('esw_nft_sale_package_content_detail')))
        ).distinct()

        # 両方のクエリセットを合わせて1つのリストにする
        all_details = list(details_with_positive_balance) + \
            list(details_without_balance)

        # 上記の結果が空の場合、適切なエラーメッセージを返す
        if not all_details:
            raise Exception(
                "No details with stock available for selected item.")

        # 在庫が存在する（または在庫データが存在しない）detailsからランダムに1つ選択
        selected_detail = random.choice(all_details)

        return selected_detail

    @classmethod
    def decrement_stock_for_selected_detail(cls, selected_detail: ESWNFTSalePackageContentDetail):
        try:
            # selected_detailに関連するNFTSaleBalanceを取得
            balance_record = ESWNFTSaleBalance.objects.get(
                esw_nft_sale_package_content_detail_id=selected_detail.id)

            # 在庫が1以上の場合、その在庫を-1して更新
            if balance_record.balance > 0:
                balance_record.balance -= 1
                balance_record.save()
            else:
                # balanceが0の場合は、エラーを送出する（もしそれが望ましい場合）
                raise Exception("No stock left for selected detail.")
        except ESWNFTSaleBalance.DoesNotExist:
            # selected_detailに関連するNFTSaleBalanceが存在しない場合は、何もしない（または、別の処理をする）
            pass

    @classmethod
    def get_nft_sale_package(cls, esw_nft_sale_package_id: int):
        try:
            esw_nft_sale_package = ESWNFTSalePackage.objects.get(
                id=esw_nft_sale_package_id)

            return esw_nft_sale_package

        except ESWNFTSalePackage.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "ESWNFTSalePackage with the provided ID does not exist.")

    @classmethod
    def get_nft_sale(cls, esw_nft_sale_id: int):
        try:
            esw_nft_sale = ESWNFTSale.objects.get(
                id=esw_nft_sale_id)

            return esw_nft_sale

        except ESWNFTSale.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "NFTSale with the provided ID does not exist.")

    @classmethod
    def get_nft_sale_package_content_detail(cls, nft_sale_package_content_detail_id: int):
        try:
            nft_sale_package_content_detail = ESWNFTSalePackageContentDetail.objects.get(
                id=nft_sale_package_content_detail_id)

            return nft_sale_package_content_detail

        except ESWNFTSalePackageContentDetail.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "ESWNFTSalePackageContentDetail with the provided ID does not exist.")

    @classmethod
    def simulation_gacha(cls, esw_nft_sale_package_id: int, count: int):

        data = {
            "count": count,
            "probability": [],
            "list": []
        }

        esw_nft_sale_package_contents = ESWNFTSalePackageContent.objects.filter(
            esw_nft_sale_package_id=esw_nft_sale_package_id)

        content_counts = {}  # 各`selected_nft_sale_package_content`の出現回数をカウントするための辞書

        for i in range(count):
            selected_nft_sale_package_content = cls.random_content_select(
                esw_nft_sale_package_contents)
            
            print('content',selected_nft_sale_package_content)

            selected_nft_sale_package_content_detail = cls.select_random_detail_with_stock(
                selected_nft_sale_package_content)

            # 以下の部分でインスタンスを手動で辞書に変換します
            detail_data = {
                'id': selected_nft_sale_package_content_detail.id,
                'name': selected_nft_sale_package_content_detail.name,
                'created_at': selected_nft_sale_package_content_detail.created_at,
                'updated_at': selected_nft_sale_package_content_detail.updated_at,
            }
            data['list'].append(detail_data)

            # 出現回数をカウント
            # ここで適切な属性名やメソッドを使用して名前やIDを取得
            content_name = str(selected_nft_sale_package_content)
            content_counts[content_name] = content_counts.get(
                content_name, 0) + 1

        # 確率を計算して'probability'に追加
        for content_name, count in content_counts.items():
            probability = count / data["count"]
            data["probability"].append({
                "name": content_name,
                "probability": probability
            })

        return data

    @classmethod
    def get_package_content_balance(cls, esw_nft_sale_package_content_id: int):

        # ESWNFTSalePackageContentDetailのインスタンスを取得します
        details = ESWNFTSalePackageContentDetail.objects.filter(
            esw_nft_sale_package_content_id=esw_nft_sale_package_content_id)

        # 該当のESWNFTSalePackageContentDetailに関連する全てのESWNFTSaleBalanceのバランスを取得します
        balances = ESWNFTSaleBalance.objects.filter(
            esw_nft_sale_package_content_detail__in=details.values_list('id', flat=True))

        # balanceのリストの合計を取得
        total_balance = sum(balances.values_list('balance', flat=True))

        return total_balance
    
    @classmethod
    def get_package_content_balance_single(cls, esw_nft_sale_package_content_detail_id: int):
        
        # 該当のESWNFTSalePackageContentDetailに関連するESWNFTSaleBalanceのバランスを取得
        balance = ESWNFTSaleBalance.objects.filter(
            esw_nft_sale_package_content_detail_id=esw_nft_sale_package_content_detail_id).get().balance      
        
        return balance

    @classmethod
    def get_active_packages(cls):
        packages = ESWNFTSalePackage.objects.filter(
            esw_nft_sale__start_date__lte=timezone.now(),esw_nft_sale__end_date__gte=timezone.now())

        result = []
        for package in packages:
            result.append({
                "package_id": package.id,
                "token_id": package.token.id,
                "price": str(package.price),
                "name": package.name,
                "start_date": package.esw_nft_sale.start_date,
                "end_date": package.esw_nft_sale.end_date
            })

        return result


    def random_select(cls, numbers, image_path_id):
        
        print(image_path_id)
        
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