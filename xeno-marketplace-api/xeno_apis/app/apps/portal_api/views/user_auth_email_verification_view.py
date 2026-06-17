from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserAuthEmailVerificationSerializer
from apps.core import UserService


class UserAuthEmailVerificationAPIView(APIView):
    def post(self, request: Request):
        serializer = UserAuthEmailVerificationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.send_verification_code_for_email_login(**serializer.data, login=True)

        return Response(status=status.HTTP_202_ACCEPTED)
