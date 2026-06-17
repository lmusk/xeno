from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core import UserService
from apps.portal_api.serializers import UserMeEmailVerificationSerializer
from apps.core.authentication import JWTAuthentication


class UserMeEmailVerificationAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):
        serializer = UserMeEmailVerificationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.email_domain_is_valid(serializer.data['email'], raise_exception=True)

        UserService.get_verification_code_for_email_update(
            **serializer.data, user=request.user)

        return Response(status=status.HTTP_202_ACCEPTED)
