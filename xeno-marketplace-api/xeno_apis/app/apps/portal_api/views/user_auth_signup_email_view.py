from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserAuthSignupEmailSerializer, UserSerializer
from apps.core import UserService
from apps.core.utils.client_info import get_client_ip_address


class UserAuthSignupEmailAPIView(APIView):
    def post(self, request: Request):
        serializer = UserAuthSignupEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.email_domain_is_valid(serializer.data['email'], raise_exception=True)

        user, auth_token = UserService.create_by_email(
            **serializer.data,
            ip_address=get_client_ip_address(request))

        userSerializer = UserSerializer(instance=user)

        data = {
            'user': userSerializer.data,
            'auth_token': auth_token,
        }

        return Response(data=data, status=status.HTTP_200_OK)
