from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core import UserService
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import UserGameEntrySerializer


class UserGameEntryAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):
        serializer = UserGameEntrySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        UserService.create_game_entry_request(**serializer.validated_data, user=request.user)

        return Response(status=status.HTTP_201_CREATED)
