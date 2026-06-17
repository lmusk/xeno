from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.utils.client_info import get_client_ip_address
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.core import UserService
from apps.game_api.serializers import UserRegisterPostSerializer, UserRegisterPutSerializer


class UserRegisterAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        serializer = UserRegisterPostSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.email_domain_is_valid(serializer.data['email'], raise_exception=True)

        UserService.send_verification_code_for_email_login(
            **serializer.data, signup=True)

        return Response(status=status.HTTP_202_ACCEPTED)

    @auth_write_required
    def put(self, request: Request):
        serializer = UserRegisterPutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.email_domain_is_valid(serializer.data['email'], raise_exception=True)

        user = UserService.update_temp_to_regular_user(**serializer.data)

        data = {
            'common_user_id': user.id.hex,
            'game_user_id': user.game_user_id,
            'email': user.email,
        }

        return Response(data=data, status=status.HTTP_201_CREATED)
