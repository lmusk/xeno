from apps.core import TokenService
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import UserTokenUseSerializer, UserTokenUseResponseSerializer


class UserTokenUseAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):
        serializer = UserTokenUseSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user_balance = TokenService.marketplace_use(**serializer.data)

        data = UserTokenUseResponseSerializer(user_balance).data

        return Response(data, status.HTTP_200_OK)
