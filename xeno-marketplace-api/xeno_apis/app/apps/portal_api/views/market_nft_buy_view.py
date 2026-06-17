from rest_framework.views import APIView
from apps.portal_api.serializers import MarknetNFTBuySerializer, NFTSerializer
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from apps.core import MarketService
from apps.core.authentication import JWTAuthentication
from rest_framework import status
from django.db import transaction
from django.utils.decorators import method_decorator


@method_decorator(transaction.non_atomic_requests, name='dispatch')
class MarketNFTBuyAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request, pk):
        serializer = MarknetNFTBuySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft = MarketService.buy(
            **serializer.data, user=request.user, nft_id=pk)
        data = NFTSerializer(instance=nft).data

        return Response(data, status.HTTP_200_OK)
