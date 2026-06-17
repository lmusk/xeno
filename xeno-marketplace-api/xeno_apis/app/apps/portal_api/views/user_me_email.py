from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserMeEmailSerializer
from apps.core.authentication import JWTAuthentication
from apps.core import UserService
from apps.portal_api.serializers import UserSerializer


class UserMeEmailAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def put(self, request: Request):
        serializer = UserMeEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = UserService.update_email(user=request.user, **serializer.data)

        responseSerializer = UserSerializer(instance=user)

        return Response(data=responseSerializer.data, status=status.HTTP_202_ACCEPTED)
