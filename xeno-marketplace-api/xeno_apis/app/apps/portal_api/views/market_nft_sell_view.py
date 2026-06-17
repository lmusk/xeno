from rest_framework.views import APIView
from apps.portal_api.serializers import NFTListingSellSerializer, NFTListingSellUpdateSerializer
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from apps.core import MarketService
from apps.core.authentication import JWTAuthentication
from rest_framework import status


class MarketNFTSellAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request, pk):
        """NFT出品"""
        serializer = NFTListingSellSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        MarketService.sell(**serializer.data, user=request.user, nft_id=pk)
        return Response(status=status.HTTP_201_CREATED)

    def put(self, request: Request, pk):
        """NFK出品情報変更"""
        serializer = NFTListingSellUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        MarketService.update(**serializer.data, user=request.user, nft_id=pk)
        return Response(status=status.HTTP_202_ACCEPTED)

    def delete(self, request: Request, pk):
        """NFT出品取り消し"""
        MarketService.revoke(user=request.user, nft_id=pk)
        return Response(status=status.HTTP_202_ACCEPTED)
