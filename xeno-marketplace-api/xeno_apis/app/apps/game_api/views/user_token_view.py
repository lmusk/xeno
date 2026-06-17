from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.game_api.core.authentication import GameAPIAuthentication
from apps.core import UserBalanceService
from apps.game_api.serializers import UserTokenSerializer


class UserTokenAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    def get(self, request: Request):
        serializer = UserTokenSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        data = UserBalanceService.get(**serializer.data)

        list = []
        for balance in data:
            list.append({
                'token_id': balance.token_id,
                'token_code': balance.token.token_code,
                'amount': balance.balance,
            })

        return Response(data=list, status=status.HTTP_200_OK)
