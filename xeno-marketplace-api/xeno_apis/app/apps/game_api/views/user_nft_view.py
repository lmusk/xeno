

from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core import NFTService
from apps.core.arweave_service import put_arweave_store_queue
from apps.game_api.core.authentication import (GameAPIAuthentication,
                                               auth_write_required)
from apps.game_api.serializers import (UserNFTResponseSerializer,
                                       UserNFTSerializer)


class UserNFTAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        serializer = UserNFTSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft = NFTService.create(**serializer.data)

        NFTService.arweave_deploy(nft=nft)

        response_serializer = UserNFTResponseSerializer(instance=nft)

        return Response(data=response_serializer.data, status=status.HTTP_201_CREATED)
