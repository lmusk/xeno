from decimal import Decimal
from apps.core import forter_api
from apps.portal_api.models import *
from apps.core.exceptions import XenoException
from apps.core import UserService, UserBalanceService, CurrencyExchangeRateService
import time

# Forter Adaptive Auth API
def adaptive_auth(
        order_id: str,
        user_id: User,
        card_id: str,
        card_no: str,
        expire: str,
        holder_name: str,
        card_no_hash: str,
        brand: str,
        point: Decimal,
        amount: int,
        token_id: int,
        forter_token_cookie: str,
        client_ipaddr: str,
        user_agent: str,
        checkout_time: int,
    ):
    
    user = UserService.get(id=user_id)
    token = Token.objects.get(pk=token_id)

    # cartItemのname変換
    token_name = None
    if token.id == 1:
        token_name = 'GXE'
    if token.id == 2:
        token_name = 'UXE'
    if token.id == 3:
        token_name = 'BUSD'
    if token.id == 4:
        token_name = 'Market Money'
    if token.id == 5:
        token_name = 'USDT'
    
    # 保持数
    get_user_tokens = UserBalanceService.get_with_default_balance(user=user)
    gxe_point = 0
    uxe_point = 0
    epop_point = 0
    gxe_amount = 0
    uxe_amount = 0
    epop_amount = 0
    rate = CurrencyExchangeRateService.get(symbol='USDJPY')
    gxe_rate = CurrencyExchangeRateService.get(symbol='GXEUSD')
    uxe_rate = CurrencyExchangeRateService.get(symbol='UXEUSD')
    for data in get_user_tokens:   
        if data['token_code'] == 'GXE':
            gxe_point = int(data['total_amount'])
            gxe_amount = int(data['total_amount'] * 30) #todo:rateの計算確認
        if data['token_code'] == 'UXE':
            uxe_point = int(data['total_amount'])
            uxe_amount = int(data['total_amount'] * 15) #todo:rateの計算確認
        if data['token_code'] == 'EPOp':
            epop_point = int(data['total_amount'])
            epop_amount = int(data['total_amount'] * rate.rate)

    connectionInformationList = {
        'customerIP': client_ipaddr, 
        'userAgent': user_agent,
        'forterTokenCookie': forter_token_cookie,
    }
    totalAmountList = {
        'amountLocalCurrency': str(amount), 
        'currency': 'JPY',
    }
    cartItemList = [
        {
            'basicItemData': {
                'productId': str(token.id),
                'name': token_name, 
                'category': 'InGameCurrency',
                'quantity': int(point), 
                'type': 'NON_TANGIBLE', 
                'price': {
                    'amountLocalCurrency': str(amount), 
                    'currency': 'JPY',
                }, 
            },
            'itemSpecificData': {
                'cryptocurrency': {
                    'destinationWallet': user.wallet_address
                }
            }
        }
    ]
    
    expirationYear = str(20) + str(expire[0:2])
    expirationMonth = str(expire[2:4])
    lastFourDigits = card_no.replace('*', '')
    
    paymentList = [
        {
            'amount': {
                'amountLocalCurrency': str(amount), 
                'currency': 'JPY',
            },
            'tokenizedCard': {
                'token': card_no_hash,
                'nameOnCard': holder_name,
                'lastFourDigits': lastFourDigits,
                'expirationMonth': expirationMonth,
                'expirationYear': expirationYear,
                'cardBrand': brand,
                'fingerprint': card_id,
                'paymentGatewayData': {
                    'gatewayName': 'GMOepsilon'
                }
            }
        }
    ]

    primaryDeliveryDetailList = {
        'deliveryType': 'DIGITAL',
        'deliveryMethod': 'account'
    }
    primaryRecipientList = {
        'personalDetails': {
            'accountId': str(user.id),
        }
    }
    accountOwnerList = {
        'email': user.email,
        'accountId': str(user.id),
        'created': int(user.created_at.timestamp()),
        'pastOrdersCount': -1
    }
    
    customerAccountDataList = {
        'created': int(user.created_at.timestamp()),
        'type': 'PRIVATE',
        'loyaltyProgramsInAccount': [
            {
                'programName': 'Market Money', # 通貨名
                'programPoints': epop_point, # 保持数
                'loyaltyPointsValue': {
                    'amountLocalCurrency': str(epop_amount), # 日本円
                    'currency': 'JPY'
                }
            },
            {
                'programName': 'GXE', # 通貨名
                'programPoints': gxe_point, # 保持数
                'loyaltyPointsValue': {
                    'amountLocalCurrency': str(gxe_amount), # 日本円
                    'currency': 'JPY'
                }
            },
            {
                'programName': 'UXE', # 通貨名
                'programPoints': uxe_point, # 保持数
                'loyaltyPointsValue': {
                    'amountLocalCurrency': str(uxe_amount), # 日本円
                    'currency': 'JPY'
                }
            }
        ]
    }
    # ミリ秒単位
    timeSentToForter = int(time.time() * 1000)
    # 秒単位
    checkoutTime = int(checkout_time)
    
    additionalIdentifierList = {
        'merchant': {
            'merchantDomain': 'https://project-xeno.com/',
            'merchantName': 'PROJECT XENO'
        }
    }
    
    try:
        response = forter_api.adaptive_auth(
            order_id,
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
            customerAccountDataList)
        return response['forterDecision']
    except XenoException as e:
        raise e

# Forter Order Status API
def order_status(
        order_id: str, 
        additional_order_id: str,
        authorization_code: str,
        processor_response_code: str,
        three_ds_status: str,
        three_ds_status_code: str,
        three_ds_status_reason_code: str,
        updated_status: str, # "PROCESSING", "SENT", "COMPLETED", "CANCELED_BY_MERCHANT", "CANCELED_BY_CUSTOMER", "RETURNED", "NO_SHOW", "REPLACED"
        status_change_reason: str
    ):
    
    processorResponseText = ''
    if processor_response_code == 'UNPROCESSED':
        processorResponseText = '未決済'
    if processor_response_code == 'CHECKED':
        processorResponseText = '有効性チェック'
    if processor_response_code == 'AUTHORIZED':
        processorResponseText = '仮売上'
    if processor_response_code == 'CAPTURED':
        processorResponseText = '売上確定'
    if processor_response_code == 'CANCELED':
        processorResponseText = 'キャンセル'
    if processor_response_code == 'AUTHENTICATED':
        processorResponseText = '未決済（3DS）'
        
    threeDsStatus = three_ds_status
    if three_ds_status_code == 'A':
        threeDsStatus = 'ATTEMPTED'
    if three_ds_status_code == 'N' or three_ds_status_code == 'R' or three_ds_status_code == 'U':
        threeDsStatus = 'FAILED_3DS'

    verificationResultsList = {
        'authorizationCode': authorization_code,
        'processorResponseCode': processor_response_code,
        'processorResponseText': processorResponseText,
        'threeDsStatus': threeDsStatus,
        'threeDsStatusCode': three_ds_status_code,
        'threeDsStatusReasonCode': three_ds_status_reason_code,
        'threeDsVersion': '2.1.0',
    }
    
    if processor_response_code == '' and three_ds_status_code == '' and three_ds_status == '':
        verificationResultsList = None
    
    eventTime = int(time.time())
    
    try:
        forter_api.order_status(
            order_id, 
            additional_order_id,
            verificationResultsList,
            eventTime, 
            updated_status,
            status_change_reason)
        return True
    except XenoException as e:
        raise e
