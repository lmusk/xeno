from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core import NFTService
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import NFTDetailResponseSerializer


class NFTInfoByTokenIdAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        nft_token_ids = request.query_params.getlist("nft_token_id")

        nfts = NFTService.list_info_dict(nft_token_ids=nft_token_ids)

        serializer = NFTDetailResponseSerializer(data=nfts, many=True)
        serializer.is_valid(raise_exception=True)
        return Response(data=serializer.data, status=status.HTTP_200_OK)
