from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import PaymentRegisterSerializer, PaymentRegisterResponseSerializer, PaymentPaymentSerializer
from apps.core import payment_service
from apps.core import forter_service
from django.conf import settings
from django.utils.decorators import method_decorator
from django.db import transaction
from datetime import datetime as dt
from apps.core.exceptions import PaymentCreditRequestForterException

@method_decorator(transaction.non_atomic_requests, name='dispatch')
class PaymentPaymentAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    # 決済登録
    def post(self, request: Request):
        serializer = PaymentRegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        payment_service.valid_register(**serializer.validated_data)

        data = payment_service.register(
            **serializer.validated_data, user_id=request.user.id.hex)

        response_serializer = PaymentRegisterResponseSerializer(
            data=dict(serializer.data, **data))
        response_serializer.is_valid(raise_exception=True)

        return Response(data=response_serializer.data, status=status.HTTP_200_OK)

    # 決済実行
    def put(self, request: Request):
        serializer = PaymentPaymentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        tds2_ret_url_prefix = settings.FINCODE_TDS2_RET_URL_PREFIX \
            if hasattr(settings, 'FINCODE_TDS2_RET_URL_PREFIX') and settings.FINCODE_TDS2_RET_URL_PREFIX else request._current_scheme_host
        
        # 'HTTP_X_FORWARDED_FOR'ヘッダを参照して転送経路のIPアドレスを取得する。
        forwarded_addresses = request.META.get('HTTP_X_FORWARDED_FOR')
        if forwarded_addresses:
            client_addr = forwarded_addresses.split(',')[0]
        else:
            client_addr = request.META.get('REMOTE_ADDR')

        # USER_AGENT
        user_agent = request.META.get('HTTP_USER_AGENT', None)

        try:
            # payment_serviceを実行
            data = payment_service.payment(
                user_id=request.user.id.hex,
                order_id=serializer.data['id'],
                access_id=serializer.data['access_id'],
                card_id=serializer.data.get('card_id'),
                card_token=serializer.data.get('card_token'),
                tds2_ret_url_prefix=tds2_ret_url_prefix,
                succeeded_uri=serializer.data.get('succeeded_uri'),
                failed_uri=serializer.data.get('failed_uri'))
            
            # checkout_timeの計算
            created = dt.strptime(data['created'], '%Y/%m/%d %H:%M:%S.%f')
            checkout_time = int(created.timestamp())
            
            # forterを実行
            forterStatus = forter_service.adaptive_auth(
                order_id=serializer.data['id'],
                user_id=request.user.id.hex,
                card_id=data['card_id'],
                card_no=data['card_no'],
                expire=data['expire'],
                holder_name=data['holder_name'],
                card_no_hash=data['card_no_hash'],
                brand=data['brand'],
                point=serializer.data.get('point'),
                amount=serializer.data.get('amount'),
                token_id=serializer.data.get('token_id'),
                forter_token_cookie=serializer.data.get('forter_token_cookie'),
                client_ipaddr=client_addr,
                user_agent=user_agent,
                checkout_time=checkout_time
            )
        except Exception:
            response_data = {'redirect_uri': serializer.data['failed_uri']}
            return Response(data=response_data, status=status.HTTP_200_OK)
        
        # forter判定に基づく分岐
        if (forterStatus in 'APPROVE') or (forterStatus in 'NOT REVIEWED'):
            if 'acs_url' in data:
                response_data = {'redirect_uri': data['acs_url']}
            else:
                response_data = {'redirect_uri': serializer.data['succeeded_uri']}
            return Response(data=response_data, status=status.HTTP_200_OK)
        
        elif forterStatus in 'DECLINED':
            forter_service.order_status(
                order_id=serializer.data['id'],
                additional_order_id=None,
                authorization_code='',
                processor_response_code='',
                three_ds_status='',
                three_ds_status_code='',
                three_ds_status_reason_code='',
                updated_status='CANCELED_BY_MERCHANT',
                status_change_reason='DECINED BY FORTER')
            
            raise PaymentCreditRequestForterException()
        
        response_data = {'redirect_uri': serializer.data['failed_uri']}
        return Response(data=response_data, status=status.HTTP_200_OK) 