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
import datetime
import pytz


class NFTSaleService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get(cls, nft_sale_package_id: int) -> NFTSalePackage:
        '''金額'''
        try:
            nft_sale_package = NFTSalePackage.objects.get(
                id=nft_sale_package_id)
        except ObjectDoesNotExist:
            nft_sale_package = None

        return nft_sale_package

    @classmethod
    def buy_package(cls, nft_sale_package_id: int, **kwargs) -> List[Dict]:
        '''パック購入'''

        if nft_sale_package_id is None:
            raise ParameterValidationException(
                'nft_sale_package_id is required.')

        with transaction.atomic():
            user = UserService.get(**kwargs)

            if user.game_user_id is None:
                raise ParameterValidationException(
                    'game_user_id is required.')

            nft_sale_package = cls.get_nft_sale_package(
                nft_sale_package_id=nft_sale_package_id)

            # セール開催中チェック
            nft_sale = NFTSaleService.get_nft_sale(
                nft_sale_id=nft_sale_package.nft_sale.id)
            if not nft_sale.is_active():
                raise SaleOpenRequestInvalidException()

            user_balance, token_withdrawal = TokenService.marketplace_use(
                game_user_id=user.game_user_id,
                common_user_id=user.id.hex,
                token_id=nft_sale_package.token.id,
                amount=nft_sale_package.price,
                platform_id=3)

            # パック購入履歴追加
            nft_sale_in_app_purchase_history = NFTSaleInAppPurchaseHistory.objects.create(
                nft_sale_package=nft_sale_package,
                token_withdrawal=token_withdrawal,
                user=user,
                amount=1
            )

            nfts = []

            # 汎用的に作る必要がある
            if nft_sale_package.id == 16:
                for i in range(10):
                    nfts.append(cls._purchase_package(
                        nft_sale_package_id=nft_sale_package_id, nft_sale_in_app_purchase_history=nft_sale_in_app_purchase_history, user=user))

                nfts.append(cls._gift_nft(
                    nft_sale_package_content_detail_id=147, nft_sale_in_app_purchase_history=nft_sale_in_app_purchase_history, user=user))

            else:
                nfts.append(cls._purchase_package(
                    nft_sale_package_id=nft_sale_package_id, nft_sale_in_app_purchase_history=nft_sale_in_app_purchase_history, user=user))

            nft_sale_in_app_purchase_history.status = NFTSaleInAppPurchaseHistory.Status.SUCCESS
            nft_sale_in_app_purchase_history.save()
            return nfts

    @classmethod
    def _purchase_package(cls, nft_sale_package_id: int, nft_sale_in_app_purchase_history: NFTSaleInAppPurchaseHistory, user: User):

        nft_sale_package_contents = NFTSalePackageContent.objects.filter(
            nft_sale_package_id=nft_sale_package_id)

        # 抽選（例：xenoやcharm単位）
        selected_nft_sale_package_content = cls.random_content_select(
            nft_sale_package_contents)

        # 詳細アイテム確定（例：グラップラーや龍の指輪単位）
        selected_nft_sale_package_content_detail = cls.select_random_detail_with_stock(
            selected_nft_sale_package_content)

        # 残数消費
        cls.decrement_stock_for_selected_detail(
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
                purchases_division=NFTSalePurchaseContent.Division.PURCHASES_PACK,
                nft_sale_in_app_purchase_history=nft_sale_in_app_purchase_history,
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
                purchases_division=NFTSalePurchaseContent.Division.PURCHASES_PACK,
                nft_sale_in_app_purchase_history=nft_sale_in_app_purchase_history,
                nft_type_id=purchase_nft_response['nftType'],
                reference_id=purchase_nft_response['referenceId'],
                nft_sale_package_content_id=selected_nft_sale_package_content['id']
            )
            nft = NFTService.get_nft(
                reference_id=purchase_nft_response['referenceId'],
                nft_type=purchase_nft_response['nftType'],
                user=user)
        nft_sale_in_app_purchase_history.status = NFTSaleInAppPurchaseHistory.Status.SUCCESS
        nft_sale_in_app_purchase_history.save()
        return nft

    @classmethod
    def _gift_nft(cls, nft_sale_package_content_detail_id: int, nft_sale_in_app_purchase_history: NFTSaleInAppPurchaseHistory, user: User):

        selected_nft_sale_package_content_detail = cls.get_nft_sale_package_content_detail(
            nft_sale_package_content_detail_id)

        # 残数消費
        cls.decrement_stock_for_selected_detail(
            selected_nft_sale_package_content_detail)

        # NFTの付与
        try:
            purchase_nft_response = GameAPI.purchase_nft(
                game_user_id=user.game_user_id, campaign_id=selected_nft_sale_package_content_detail.campaign_id, campaign_setting_id=selected_nft_sale_package_content_detail.campaign_setting_id)
        except:
            raise UserNFTPurchaseException("GameAPI:: Purchase NFT fail")

        # 付与詳細情報追加
        NFTSalePurchaseContent.objects.create(
            purchases_division=NFTSalePurchaseContent.Division.PURCHASES_PACK,
            nft_sale_in_app_purchase_history=nft_sale_in_app_purchase_history,
            nft_type_id=purchase_nft_response['nftType'],
            reference_id=purchase_nft_response['referenceId'],
            nft_sale_package_content_id=selected_nft_sale_package_content_detail.nft_sale_package_content.id
        )
        nft = NFTService.get_nft(
            reference_id=purchase_nft_response['referenceId'], nft_type=purchase_nft_response['nftType'], user=user)

        return nft

    @classmethod
    def get_nft_sale_balances_for_package_content(nft_sale_package_content_id):
        # 与えられたNFTSalePackageContent IDに関連するNFTSalePackageContentDetailを取得
        details = NFTSalePackageContentDetail.objects.filter(
            nft_sale_package_content_id=nft_sale_package_content_id)

        # 上記で取得した各detailに紐づくNFTSaleBalanceを取得
        balances = [NFTSaleBalance.objects.get(
            nft_sale_package_content_detail_id=detail.id) for detail in details]

        return balances

    @classmethod
    def random_content_select(cls, package_contents_data) -> dict:
        package_contents_data_decimal = []

        for item in package_contents_data:
            # それぞれのNFTSalePackageContentに関連するNFTSalePackageContentDetailを取得
            related_content_details = NFTSalePackageContentDetail.objects.filter(
                nft_sale_package_content=item)

            # それぞれのNFTSalePackageContentDetailに関連するNFTSaleBalanceの在庫数を合計
            total_balance = sum([NFTSaleBalance.objects.get(nft_sale_package_content_detail=detail).balance if NFTSaleBalance.objects.filter(
                nft_sale_package_content_detail=detail).exists() else float('inf') for detail in related_content_details])

            # 無限の在庫か、在庫が0以上のものだけを考慮
            if total_balance == float('inf') or total_balance > 0:
                package_contents_data_decimal.append({
                    'id': item.id,
                    'probability': Decimal(item.probability) / Decimal('100'),
                    'name': item.name,
                    'nft_sale_package_id': item.nft_sale_package_id,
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
    def select_random_detail_with_stock(cls, selected_item) -> NFTSalePackageContentDetail:
        # 選択されたitemに関連するNFTSalePackageContentDetailを取得
        related_content_details = NFTSalePackageContentDetail.objects.filter(
            nft_sale_package_content_id=selected_item['id']
        )

        # 在庫が存在するNFTSalePackageContentDetailを取得
        details_with_positive_balance = related_content_details.filter(
            nftsalebalance__balance__gt=0
        ).distinct()

        # 在庫データがないNFTSalePackageContentDetailを取得
        details_without_balance = related_content_details.filter(
            ~Q(id__in=Subquery(NFTSaleBalance.objects.filter(
                nft_sale_package_content_detail=OuterRef('id')).values('nft_sale_package_content_detail')))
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
    def decrement_stock_for_selected_detail(cls, selected_detail: NFTSalePackageContentDetail):
        try:
            # selected_detailに関連するNFTSaleBalanceを取得
            balance_record = NFTSaleBalance.objects.get(
                nft_sale_package_content_detail_id=selected_detail.id)

            # 在庫が1以上の場合、その在庫を-1して更新
            if balance_record.balance > 0:
                balance_record.balance -= 1
                balance_record.save()
            else:
                # balanceが0の場合は、エラーを送出する（もしそれが望ましい場合）
                raise Exception("No stock left for selected detail.")
        except NFTSaleBalance.DoesNotExist:
            # selected_detailに関連するNFTSaleBalanceが存在しない場合は、何もしない（または、別の処理をする）
            pass

    @classmethod
    def get_nft_sale_package(cls, nft_sale_package_id: int):
        try:
            nft_sale_package = NFTSalePackage.objects.get(
                id=nft_sale_package_id)

            return nft_sale_package

        except NFTSalePackage.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "NFTSalePackage with the provided ID does not exist.")

    @classmethod
    def get_nft_sale(cls, nft_sale_id: int):
        try:
            nft_sale = NFTSale.objects.get(
                id=nft_sale_id)

            return nft_sale

        except NFTSale.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "NFTSale with the provided ID does not exist.")

    @classmethod
    def get_nft_sale_package_content_detail(cls, nft_sale_package_content_detail_id: int):
        try:
            nft_sale_package_content_detail = NFTSalePackageContentDetail.objects.get(
                id=nft_sale_package_content_detail_id)

            return nft_sale_package_content_detail

        except NFTSalePackageContentDetail.DoesNotExist:
            # レコードが存在しない場合の処理
            raise ValidationError(
                "NFTSalePackageContentDetail with the provided ID does not exist.")

    @classmethod
    def simulation_gacha(cls, nft_sale_package_id: int, count: int):

        data = {
            "count": count,
            "probability": [],
            "list": []
        }

        nft_sale_package_contents = NFTSalePackageContent.objects.filter(
            nft_sale_package_id=nft_sale_package_id)

        content_counts = {}  # 各`selected_nft_sale_package_content`の出現回数をカウントするための辞書

        for i in range(count):
            selected_nft_sale_package_content = cls.random_content_select(
                nft_sale_package_contents)
            selected_nft_sale_package_content_detail = cls.select_random_detail_with_stock(
                selected_nft_sale_package_content)

            # 以下の部分でインスタンスを手動で辞書に変換します
            detail_data = {
                'id': selected_nft_sale_package_content_detail.id,
                'name': selected_nft_sale_package_content_detail.name,
                'campaign_id': selected_nft_sale_package_content_detail.campaign_id,
                'campaign_setting_id': selected_nft_sale_package_content_detail.campaign_setting_id,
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
    def get_package_content_balance(cls, nft_sale_package_content_id: int):

        # NFTSalePackageContentDetailのインスタンスを取得します
        details = NFTSalePackageContentDetail.objects.filter(
            nft_sale_package_content_id=nft_sale_package_content_id)

        # 該当のNFTSalePackageContentDetailに関連する全てのNFTSaleBalanceのバランスを取得します
        balances = NFTSaleBalance.objects.filter(
            nft_sale_package_content_detail__in=details.values_list('id', flat=True))

        # balanceのリストの合計を取得
        total_balance = sum(balances.values_list('balance', flat=True))

        return total_balance

    @classmethod
    def get_package_purchase_ranking(cls):
        # 日本のタイムゾーンを設定
        tz_japan = pytz.timezone('Asia/Tokyo')

        # 各期間の開始日と終了日
        periods = [
            (datetime.date(2023, 8, 1), datetime.date(2023, 8, 3)),
            (datetime.date(2023, 8, 4), datetime.date(2023, 8, 6)),
            (datetime.date(2023, 8, 7), datetime.date(2023, 8, 9)),
            (datetime.date(2023, 8, 10), datetime.date(2023, 8, 12)),
            (datetime.date(2023, 8, 13), datetime.date(2023, 8, 15)),
        ]

        # 各期間のデータを取得
        all_results = {}
        for start_date, end_date in periods:
            # タイムゾーンを考慮してフィルタリング
            start_datetime = timezone.make_aware(
                datetime.datetime.combine(start_date, datetime.time(0, 0)), tz_japan)
            end_datetime = timezone.make_aware(datetime.datetime.combine(
                end_date, datetime.time(23, 59, 59, 999999)), tz_japan)

            aggregated_data = NFTSaleInAppPurchaseHistory.objects.filter(
                created_at__range=(start_datetime, end_datetime)
            ).values('user_id').annotate(
                total_price=Sum(F('nft_sale_package__price')),
                last_purchase_date=Max('created_at')
            ).order_by('-total_price', 'last_purchase_date')[:7]  # 7位まで取得

            result = []
            for data in aggregated_data:
                result.append({
                    "user_id": data['user_id'],
                    "total_price": data['total_price'],
                    # 日本の時間に変換
                    "last_purchase_date": data['last_purchase_date'].astimezone(tz_japan)
                })

            all_results[f"{start_date} ~ {end_date}"] = result

        # 全体のデータ
        aggregated_data_overall = NFTSaleInAppPurchaseHistory.objects.values('user_id').annotate(
            total_price=Sum(F('nft_sale_package__price')),
            last_purchase_date=Max('created_at')
        ).order_by('-total_price', 'last_purchase_date')[:7]

        overall_result = []
        for data in aggregated_data_overall:
            overall_result.append({
                "user_id": data['user_id'],
                "total_price": data['total_price'],
                "last_purchase_date": data['last_purchase_date'].astimezone(tz_japan)
            })

        all_results["Overall"] = overall_result

        return all_results

    @classmethod
    def get_active_packages(cls):
        packages = NFTSalePackage.objects.filter(
            nft_sale__start_date__lte=timezone.now(), nft_sale__end_date__gte=timezone.now())

        result = []
        for package in packages:
            result.append({
                "package_id": package.id,
                "token_id": package.token.id,
                "price": str(package.price),
                "name": package.name,
                "start_date": package.nft_sale.start_date,
                "end_date": package.nft_sale.end_date
            })

        return result
