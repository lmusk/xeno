from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.core import UserBalanceService
from apps.core.authentication import JWTAuthentication


class UserTokenAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        data = UserBalanceService.get_with_default_balance(user=request.user)

        return Response(data=data, status=status.HTTP_200_OK)
