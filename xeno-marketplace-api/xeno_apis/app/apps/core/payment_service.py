
import datetime
import decimal
from decimal import Decimal
import json
from zoneinfo import ZoneInfo
from apps.core.exceptions import XenoException, PaymentAmountRequestInvalidException, PaymentCreditRequestInvalidException
from apps.core import payment_api
from apps.core import forter_service
from django.db import transaction
from apps.core import UserService, UserBalanceService
from apps.portal_api.models import *
from apps.core import constant


def round_up(value, decimals):
    with decimal.localcontext() as ctx:
        d = decimal.Decimal(value)
        ctx.rounding = decimal.ROUND_UP
        return round(d, decimals)


def valid_register(token_id: int, point: Decimal, amount: Decimal):

    if token_id == 1 or token_id == 2 or token_id == 4:

        currency_exchange_rates = CurrencyExchangeRate.objects \
            .filter(symbol='USDJPY') \
            .order_by('-rate_timestamp')[:2]

        token_purchase_fee = TokenPurchaseFee.objects.get(
            status=TokenPurchaseFee.Status.ACTIVE,
            token=Token.objects.get(pk=token_id)
        ).purchase_fee

        p_value = 1
        if token_id == 1 or token_id == 2:
            p_value = PointValue.objects.get(
                token=Token.objects.get(pk=token_id)).value

        amount_without_fee = point * p_value * currency_exchange_rates[0].rate
        amount_with_fee = amount_without_fee + \
            amount_without_fee * token_purchase_fee/100
        if round_up(amount_with_fee, 0).compare(amount) == 0:
            return

        amount_without_fee = point * p_value * currency_exchange_rates[1].rate
        amount_with_fee = amount_without_fee + \
            amount_without_fee * token_purchase_fee / 100
        if round_up(amount_with_fee, 0).compare(amount) == 0:
            return
        # debug for exception case
        print(f'token_id: {token_id} point: {point} amount: {amount}')

        amount_without_fee = point * p_value * currency_exchange_rates[0].rate
        amount_with_fee = amount_without_fee + \
            amount_without_fee * token_purchase_fee / 100
        print(
            f'currency_exchange_rates0: {round_up(amount_with_fee, 0)}')

        amount_without_fee = point * p_value * currency_exchange_rates[1].rate
        amount_with_fee = amount_without_fee + \
            amount_without_fee * token_purchase_fee / 100
        print(
            f'currency_exchange_rates1: {round_up(amount_with_fee, 0)}')

        raise PaymentAmountRequestInvalidException()


# 決済登録
def register(user_id: str, token_id: int, point: Decimal, amount: int):
    with transaction.atomic():
        user = UserService.get(id=user_id)
        token = Token.objects.get(pk=token_id)
        # クレカのホワイトリスト
        if user.credit_valid_flag == 0 and token_id == 4: 
            raise PaymentCreditRequestInvalidException()
        else :
            data = payment_api.register(amount=amount)
            
            PurchasePointHistory.objects.create(
                user=user,
                token=token,
                point=point,
                order_id=data['id'],
                access_id=data['access_id'],
                amount=amount,
                status=PurchasePointHistory.Status.REGISTER)

            return data


# 決済実行
def payment(user_id: str,
            order_id: str,
            access_id: str,
            card_id: str | None,
            card_token: str | None,
            tds2_ret_url_prefix: str,
            succeeded_uri: str,
            failed_uri: str):
    with transaction.atomic():
        user = UserService.get(id=user_id)

        purchasePointHistory = PurchasePointHistory.objects.get(
            order_id=order_id, access_id=access_id, status=PurchasePointHistory.Status.REGISTER)

        data = payment_api.payment(id=order_id,
                                   access_id=access_id,
                                   card_id=card_id,
                                   card_token=card_token,
                                   user_id=user_id,
                                   tds2_ret_url_prefix=tds2_ret_url_prefix)

        PurchasePointHistory.objects.create(
            user=user,
            token=purchasePointHistory.token,
            point=purchasePointHistory.point,
            order_id=order_id,
            access_id=access_id,
            amount=purchasePointHistory.amount,
            succeeded_uri=succeeded_uri,
            failed_uri=failed_uri,
            status=PurchasePointHistory.Status.PAYMENT_PROCESSING)

        return data


# 決済認証
def payment_authentication(order_id: str, access_id: str, param: str, event: str):
    with transaction.atomic():
        purchasePointHistory = PurchasePointHistory.objects.get(
            order_id=order_id, access_id=access_id, status=PurchasePointHistory.Status.PAYMENT_PROCESSING)
        
        # envent
        # 3DSMethodFinished : 3DS2.0初期化処理が完了しました。3DS2.0認証実行をしてください。
        # 3DSMethodSkipped  : 3DS2.0初期化処理をスキップしました。3DS2.0認証実行をしてください。
        # AuthResultReady   : 3DS2.0認証結果取得の準備が完了しました。

        # if param == 'Y':
        if event == '3DSMethodFinished' or event == '3DSMethodSkipped':
            # 3DS2.0認証実行
            try:
                res = payment_api.secure2(access_id=access_id, param=param)
                # print('payment_authentication():', event, res)

                if res['tds2_trans_result'] == 'A' or res['tds2_trans_result'] == 'Y':
                    # 3Dセキュア非対応 または 不要
                    # 認証後決済
                    tds2_result = res['tds2_trans_result']
                    three_ds_code = res['tds2_trans_result_reason']
                
                    settle(order_id=order_id, access_id=access_id, tds2_result=tds2_result, three_ds_code=three_ds_code)
                    return purchasePointHistory.succeeded_uri
                elif res['tds2_trans_result'] == 'C':
                    return res['challenge_url']
                
                # 3DSまで到達しない
                forter_service.order_status(
                    order_id=order_id,
                    additional_order_id='',
                    authorization_code='',
                    processor_response_code='',
                    three_ds_status='',
                    three_ds_status_code=res['tds2_trans_result'],
                    three_ds_status_reason_code=res['tds2_trans_result_reason'],
                    updated_status='CANCELED_BY_MERCHANT',
                    status_change_reason='3DS ERROR')
                
                return purchasePointHistory.failed_uri
            except XenoException as e:
                return purchasePointHistory.failed_uri + '?error_code=' + e.code

        if event == 'AuthResultReady':
            try:
                # 認証結果取得
                res = payment_api.get_secure2(access_id=access_id)
                # print('payment_authentication(): AuthResultReady', res)

                tds2_result = res['tds2_trans_result']
                three_ds_code = res['tds2_trans_result_reason']
                
                # 認証後決済
                settle(order_id=order_id, access_id=access_id, tds2_result=tds2_result, three_ds_code=three_ds_code)
                return purchasePointHistory.succeeded_uri
            except XenoException as e:

                forter_service.order_status(
                    order_id=order_id,
                    additional_order_id='',
                    authorization_code='',
                    processor_response_code='',
                    three_ds_status='',
                    three_ds_status_code=res['tds2_trans_result'],
                    three_ds_status_reason_code=res['tds2_trans_result_reason'],
                    updated_status='CANCELED_BY_MERCHANT',
                    status_change_reason='3DS ERROR')
                
                return purchasePointHistory.failed_uri + '?error_code=' + e.code
            except Exception as e:
                return purchasePointHistory.failed_uri


# 認証後決済
def settle(order_id: str, access_id: str, tds2_result: str, three_ds_code: str):
    with transaction.atomic():
        try:
            purchasePointHistory = PurchasePointHistory.objects.get(
                order_id=order_id, access_id=access_id, status=PurchasePointHistory.Status.PAYMENT_PROCESSING)

            # 認証後決済
            res = payment_api.secure(id=order_id, access_id=access_id)
            # print('settle():', res)

            user = purchasePointHistory.user

            PurchasePointHistory.objects.create(
                user=user,
                token=purchasePointHistory.token,
                point=purchasePointHistory.point,
                order_id=order_id,
                access_id=access_id,
                amount=purchasePointHistory.amount,
                succeeded_uri=purchasePointHistory.succeeded_uri,
                failed_uri=purchasePointHistory.failed_uri,
                status=PurchasePointHistory.Status.PAID)

            token_purchase = TokenPurchase.objects.create(
                user=user,
                token=purchasePointHistory.token,
                amount=purchasePointHistory.point,
                payment_method=TokenPurchase.PaymentMethod.CREDIT,
                purchase_status=TokenPurchase.Status.SUCCESS,
            )

            UserBalanceService.add_token(
                user=user,
                token_id=purchasePointHistory.token.id,
                amount=purchasePointHistory.point,
                division=constant.TokenEarnType.Division.CREDIT_CARD_PURCHASE.value,
                token_purchase=token_purchase,
                platform_id=3,
                expiration_date=datetime.datetime.now(
                    ZoneInfo('Asia/Tokyo')) + datetime.timedelta(days=180),
            )

            TokenPurchaseCredit.objects.create(
                token_purchase=token_purchase,
                payment_service='fincode',
                amount=purchasePointHistory.amount,
                transaction_id=purchasePointHistory.order_id
            )
            
            forter_service.order_status(
                order_id=order_id,
                additional_order_id=res['transaction_id'],
                authorization_code=res['approve'],
                processor_response_code=res['status'],
                three_ds_status=res['tds2_status'],
                three_ds_status_code=tds2_result,
                three_ds_status_reason_code=three_ds_code,
                updated_status='COMPLETED',
                status_change_reason='TRANSACTION COMPLETED')
            
        except XenoException as e:
            errors = json.loads(e.detail)['errors']

            if hasattr(errors[0], 'error_message'):
                # fincode APIのエラー
                raise XenoException(
                    detail=errors[0]['error_message'], code=errors[0]['error_code'])
            else:
                print('認証後決済', e)
                raise e


# カード登録
def add_card(user_id: str, default: bool, card_token: str):
    add_customer_if_not_exist(user_id)

    data = payment_api.add_card(user_id, default, card_token)

    return dict(
        card_id=data['id'],
        default=True if data['default_flag'] == '1' else False,
        card_no=data['card_no'],
        expire=data['expire'],
        holder_name=data['holder_name'],
        type=data['type'],
        created=data['created'],
        updated=data['updated']
    )


# カード一覧取得
def get_cards(user_id: str):
    add_customer_if_not_exist(user_id)

    data = payment_api.get_cards(user_id)['list']

    return list(map(lambda i: dict(
        card_id=i['id'],
        default=True if i['default_flag'] == '1' else False,
        card_no=i['card_no'],
        expire=i['expire'],
        holder_name=i['holder_name'],
        card_no_hash=i['card_no_hash'],
        type=i['type'],
        brand=i['brand'],
        created=i['created'],
        updated=i['updated']
    ), data))


# カード削除
def delete_card(user_id: str, card_id: str):
    add_customer_if_not_exist(user_id)

    data = payment_api.delete_card(user_id, card_id)

    return dict(
        card_id=data['id'],
    )


# 顧客登録
def add_customer_if_not_exist(user_id: str):
    try:
        payment_api.get_customer(user_id)
        return False
    except XenoException as e:
        if e.code == 'E0002003002':
            payment_api.create_customer(user_id)
            return True
        else:
            raise e
