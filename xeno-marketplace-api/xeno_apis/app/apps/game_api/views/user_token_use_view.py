from apps.core import TokenService
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.game_api.serializers import UserTokenUseSerializer, UserTokenUseResponseSerializer


class UserTokenUseAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        serializer = UserTokenUseSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        token_withdraw = TokenService.use(**serializer.data)
        data = UserTokenUseResponseSerializer(token_withdraw).data

        return Response(data, status.HTTP_200_OK)
