from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.request import Request
from apps.core.authentication import JWTAuthentication
from apps.core import UserService


class UserAuthLogoutAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        user = self.request.user
        logout_response = UserService.logout_user(user=user)
        return Response(logout_response, status=status.HTTP_200_OK)