from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core import UserService
from apps.portal_api.serializers import UserAuthWalletAddressVerificationSerializer
from apps.portal_api.models import User
from apps.core.exceptions import AuthenticationException


class UserAuthWalletAddressVerificationAPIView(APIView):
    def post(self, request: Request):
        serializer = UserAuthWalletAddressVerificationSerializer(
            data=request.data)
        serializer.is_valid(raise_exception=True)

        verification_code = UserService.get_verification_code_for_wallet_address_login(
            **serializer.data)

        return Response(data={'verification_code': verification_code}, status=status.HTTP_200_OK)
