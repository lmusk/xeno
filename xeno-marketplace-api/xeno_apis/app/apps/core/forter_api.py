
from typing import Literal
from django.conf import settings
from apps.core.exceptions import XenoException
import json
import requests
from apps.portal_api.models import User

# Forter Adaptive Auth API
def adaptive_auth(
        order_id: str,
        additionalIdentifierList,
        timeSentToForter,
        checkoutTime,
        connectionInformationList,
        totalAmountList,
        cartItemList,
        paymentList,
        primaryDeliveryDetailList,
        primaryRecipientList,
        accountOwnerList,
        customerAccountDataList):
    # https://portal.forter.com/app/developer/api/api/services-and-apis/adaptive-auth-transaction-api#request
    return __request('post', f'/v3/adaptive-auth/orders/{order_id}',
                     orderId=order_id, # オーダーID String
                     orderType='WEB', # 注文タイプ ENUM
                     authorizationStep='PRE_AUTHORIZATION', # 承認ステップ ENUM
                     additionalIdentifiers=additionalIdentifierList, # 追加識別子 []
                     timeSentToForter=timeSentToForter, # リクエスト送信時刻toForter Number
                     checkoutTime=checkoutTime, # チェックアウト時間 Number
                     connectionInformation=connectionInformationList, # 接続情報 []
                     totalAmount=totalAmountList, # 合計金額 []
                     cartItems=cartItemList, # カート項目 [] 
                     payment=paymentList, # 支払い []
                     primaryDeliveryDetails=primaryDeliveryDetailList, # 一次配送詳細 []
                     primaryRecipient=primaryRecipientList, # 一次受信者 [] 
                     accountOwner=accountOwnerList, # アカウントの所有者 [] 
                     customerAccountData=customerAccountDataList, # 顧客アカウントデータ []
                    )
    
# Forter Order Status API
def order_status(
        order_id: str, 
        additional_order_id: str,
        verificationResultsList,
        event_time: int, 
        updated_status: str,
        statusChangeReason: str):
    # https://portal.forter.com/app/developer/api/api/services-and-apis/status-api
    return __request('put', f'/v2/status/{order_id}',
                     orderId=order_id, # オーダーID String
                     additionalOrderId=additional_order_id, # トランザクションID String
                     verificationResults=verificationResultsList, # オーソリ／3DS結果を返すオブジェクト []
                     eventTime=event_time, # イベント時間 Number
                     updatedStatus=updated_status, # 更新ステータス ENUM
                     statusChangeReason=statusChangeReason, # ステータス変更理由 String
                    )

def __request(request_method: Literal['post'] | Literal['put'] | Literal['get'] | Literal['delete'], path: str, **kwargs):
    headers = {
        'accept': 'application/json',
        'api-version': '2.11',
        'Content-Type': 'application/json',
        'x-forter-siteid': f'{settings.FORTER_SITE_ID}',
        'authorization': f'Basic {settings.FORTER_AUTH_KEY}'
    }


    if request_method == 'get' or request_method == 'delete':
        response = requests.request(
            request_method,
            f'{settings.FORTER_API_URI_PREFIX}{path}',
            params=kwargs,
            headers=headers)
    else:
        json_text = json.dumps(kwargs)
        response = requests.request(
            request_method,
            f'{settings.FORTER_API_URI_PREFIX}{path}',
            data=json_text,
            headers=headers)

    if not response.ok:
        json_text = response.content.decode()
        json_data = json.loads(json_text)
        code = json_data['errors'][0]['error_code']
        raise XenoException(json_text, code=code)

    return response.json()
