from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core import UserService
from apps.portal_api.serializers import UserMeWalletAddressVerificationSerializer
from apps.core.authentication import JWTAuthentication


class UserMeWalletAddressVerificationAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):
        serializer = UserMeWalletAddressVerificationSerializer(
            data=request.data)
        serializer.is_valid(raise_exception=True)

        verification_code = UserService.get_verification_code_for_wallet_address_update(
            **serializer.data, user=request.user)

        return Response(data={'verification_code': verification_code}, status=status.HTTP_202_ACCEPTED)
