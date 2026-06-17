from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status

from apps.core.authentication import JWTAuthentication
from apps.core.user_token_expiration_service import UserTokenExpirationService


class UserTokenExpirationAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    # 消費期限があるMM,コインを返却する
    def get(self, request: Request):

        user_token_expirations = UserTokenExpirationService.get(
            user=request.user)
    
        formatted_data = UserTokenExpirationService.change_format(user_token_expirations)

        return Response(data=formatted_data, status=status.HTTP_200_OK)
