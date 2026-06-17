from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.core import UserService
from apps.game_api.serializers import UserTempUserSerializer


class UserTempUserAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        serializer = UserTempUserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.createTemporaryUser(**request.data)

        return Response(status=status.HTTP_201_CREATED)
