from rest_framework.views import APIView
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.game_api.serializers import UserLinkageSerializer
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core import UserService


class UserLinkageAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        serializer = UserLinkageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = UserService.linkage_with_verification(**serializer.data)

        return Response(data={'common_user_id': user.id.hex}, status=status.HTTP_200_OK)
