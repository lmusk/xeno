from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.core import TokenService
from apps.portal_api.serializers import UserTokenWithdrawSerializer
from django.db import transaction
from django.utils.decorators import method_decorator


@method_decorator(transaction.non_atomic_requests, name='dispatch')
class UserTokenWithdrawAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):
        serializer = UserTokenWithdrawSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        TokenService.withdraw(
            token_id=serializer.data['token_id'],
            amount=serializer.data['point_amount'],
            network_id=serializer.data['network_id'],
            actual_value=serializer.data['token_amount'],
            platform_id=3,
            user=request.user)

        return Response(status=status.HTTP_202_ACCEPTED)
