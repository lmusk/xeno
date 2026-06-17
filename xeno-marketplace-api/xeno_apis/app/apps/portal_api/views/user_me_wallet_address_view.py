from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserMeWalletAddressSerializer, UserSerializer
from apps.core.authentication import JWTAuthentication
from apps.core import UserService


class UserMeWalletAddressAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def put(self, request: Request):
        serializer = UserMeWalletAddressSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = UserService.update_wallet_address(
            user=request.user, **serializer.data)

        responseSerializer = UserSerializer(instance=user)

        return Response(data=responseSerializer.data, status=status.HTTP_202_ACCEPTED)
