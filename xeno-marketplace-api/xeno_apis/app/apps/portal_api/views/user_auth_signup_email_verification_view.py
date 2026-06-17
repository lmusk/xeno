from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserAuthSignupEmailVerificationSerializer
from apps.core import UserService


class UserAuthSignupEmailVerificationAPIView(APIView):
    def post(self, request: Request):
        serializer = UserAuthSignupEmailVerificationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        UserService.email_domain_is_valid(serializer.data['email'], raise_exception=True)

        UserService.send_verification_code_for_email_login(**serializer.data, signup=True)

        return Response(status=status.HTTP_202_ACCEPTED)
