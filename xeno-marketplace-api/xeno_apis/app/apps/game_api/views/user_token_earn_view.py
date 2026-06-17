from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core import TokenService
from apps.game_api.serializers import UserTokenEarnSerializer, UserTokenEarnResponseSerializer
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required


class UserTokenEarnAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        serializer = UserTokenEarnSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        token_earn = TokenService.earn(**serializer.data)
        data = UserTokenEarnResponseSerializer(token_earn).data

        return Response(data, status.HTTP_200_OK)
