
from typing import Literal
from django.conf import settings
from django.urls import reverse
from apps.core.exceptions import XenoException
import json
import requests


# 決済登録
def register(amount: int):
    # https://docs.fincode.jp/api#tag/%E6%B1%BA%E6%B8%88/operation/postPayments
    return __request('post', '/v1/payments',
                     pay_type='Card',  # 決済種別
                     job_code='CAPTURE',  # 売上確定
                     amount=str(amount),  # 利用金額
                     tds_type='2',  # 3Dセキュア利用種別: 2=3DS2.0を利用
                     tds2_type='3'  # 3DS2.0非対応時の動作: 3=3DS2.0の認証なしでオーソリを実施し、決済処理を行う
                     )


# 決済実行
def payment(id: str, access_id: str, card_id: str | None, card_token: str | None, user_id: str, tds2_ret_url_prefix: str = ''):
    # https://docs.fincode.jp/api#tag/%E6%B1%BA%E6%B8%88/operation/putPaymentsId

    tds2_ret_url = f'{tds2_ret_url_prefix}{reverse("portal_api:3ds_callback", args=[id])}'

    # market.project-xeno.com の Reverse proxy 対策
    if hasattr(settings, 'FINCODE_TDS2_RET_URL_REWRITE') and len(settings.FINCODE_TDS2_RET_URL_REWRITE) == 2:
        tds2_ret_url = tds2_ret_url.replace(
            *settings.FINCODE_TDS2_RET_URL_REWRITE)

    if card_id is not None:
        # 登録済みカードで決済
        return __request('put', f'/v1/payments/{id}',
                         pay_type='Card',  # 決済種別
                         access_id=access_id,  # 取引ID
                         customer_id=user_id,
                         card_id=card_id,  # 登録済みカードID
                         method='1',  # 支払方法: 1=一括
                         tds2_ret_url=tds2_ret_url)
    else:
        # 都度入力のカード番号で決済
        return __request('put', f'/v1/payments/{id}',
                         pay_type='Card',  # 決済種別
                         access_id=access_id,  # 取引ID
                         token=card_token,  # カードトークン発行より返却される値
                         method='1',  # 支払方法: 1=一括
                         tds2_ret_url=tds2_ret_url)


# 3DS2.0認証実行
def secure2(access_id: str, param: str):
    # https://docs.fincode.jp/api#tag/%E6%B1%BA%E6%B8%88/paths/~1secure2~1%7Baccess_id%7D/put
    return __request('put', f'/v1/secure2/{access_id}',
                     param=param,  # 決済実行後、acs_urlにアクセスしてtds2_ret_urlに対して返却されるparam
                     )


# 3DS2.0認証実行結果取得
def secure(id: str, access_id: str):
    # https://docs.fincode.jp/api#tag/%E6%B1%BA%E6%B8%88/paths/~1secure2~1{access_id}/get
    return __request('put', f'/v1/payments/{id}/secure',
                     pay_type='Card',  # クレジットカード決済
                     access_id=access_id,  # 取引ID
                     )


# 認証後決済
def get_secure2(access_id: str):
    # https://docs.fincode.jp/api#tag/%E6%B1%BA%E6%B8%88/operation/putPaymentsIdSecure
    return __request('get', f'/v1/secure2/{access_id}')


# 顧客登録
def create_customer(user_id: str):
    # https://docs.fincode.jp/api#tag/%E9%A1%A7%E5%AE%A2/operation/postCustomers
    return __request('post', f'/v1/customers', id=user_id)


# 顧客取得
def get_customer(user_id: str):
    # https://docs.fincode.jp/api#tag/%E9%A1%A7%E5%AE%A2/operation/postCustomers
    return __request('get', f'/v1/customers/{user_id}')


# カード登録
def add_card(user_id: str, default: bool, card_token: str):
    # https://docs.fincode.jp/api#tag/%E3%82%AB%E3%83%BC%E3%83%89/operation/postCustomersCustomer_idCards
    return __request('post', f'/v1/customers/{user_id}/cards',
                     default_flag='1' if default else '0',
                     token=card_token)


# カード一覧取得
def get_cards(user_id: str):
    # https://docs.fincode.jp/api#tag/%E3%82%AB%E3%83%BC%E3%83%89/operation/getCustomersCustomer_idCards
    return __request('get', f'/v1/customers/{user_id}/cards')


# カード削除
def delete_card(user_id: str, card_id):
    # https://docs.fincode.jp/api#tag/%E3%82%AB%E3%83%BC%E3%83%89/operation/deleteCustomersCustomer_idCardsId
    return __request('delete', f'/v1/customers/{user_id}/cards/{card_id}')


def __request(request_method: Literal['post'] | Literal['put'] | Literal['get'] | Literal['delete'], path: str, **kwargs):
    headers = {
        'Authorization': f'Bearer {settings.FINCODE_SECRET_KEY}',
        'Content-Type': 'application/json'
    }

    if request_method == 'get' or request_method == 'delete':
        response = requests.request(
            request_method,
            f'{settings.FINCODE_API_URI_PREFIX}{path}',
            params=kwargs,
            headers=headers)
    else:
        json_text = json.dumps(kwargs)
        response = requests.request(
            request_method,
            f'{settings.FINCODE_API_URI_PREFIX}{path}',
            data=json_text,
            headers=headers)

    if not response.ok:
        json_text = response.content.decode()
        json_data = json.loads(json_text)
        code = json_data['errors'][0]['error_code']
        raise XenoException(json_text, code=code)

    return response.json()
