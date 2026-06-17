from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers.nft_sale_price_serializer import NFTSalePackagePriceRequestSerializer, NFTSalePackagePriceSerializer
from apps.portal_api.serializers.nft_sale_purchase_serializer import NFTSalePackagePurchaseRequestSerializer
from apps.portal_api.serializers.nft_sale_simulation_serializer import NFTSalePackageSimulationRequestSerializer
from apps.core.nft_sale_service import NFTSaleService
from apps.portal_api.serializers.nft_sale_package_content_balance_serializer import NftPackageContentBalanceRequestSerializer


class MarketNftPackagePriceAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):

        serializer = NFTSalePackagePriceRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)

        price = NFTSaleService.get(
            nft_sale_package_id=serializer.validated_data['id'])

        if price is not None:
            serializer = NFTSalePackagePriceSerializer(
                price)
            return Response(data=serializer.data, status=status.HTTP_200_OK)
        else:
            return Response(data={'price': 0}, status=status.HTTP_200_OK)


class MarketNftPackagePurchaseAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):

        serializer = NFTSalePackagePurchaseRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nfts = NFTSaleService.buy_package(
            nft_sale_package_id=serializer.validated_data['nft_sale_package_id'], user=request.user)

        return Response(data=nfts, status=status.HTTP_200_OK)


class MarketNftPackageContentBalanceAPIView(APIView):

    def get(self, request: Request):

        serializer = NftPackageContentBalanceRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)

        return Response(data=NFTSaleService.get_package_content_balance(
            nft_sale_package_content_id=serializer.validated_data['nft_sale_package_content_id']
        ), status=status.HTTP_200_OK)


class MarketNftPackagePurchaseRankingAPIView(APIView):

    def get(self, request: Request):

        return Response(data=NFTSaleService.get_package_purchase_ranking(), status=status.HTTP_200_OK)


class MarketNftPackageSimulationAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):

        serializer = NFTSalePackageSimulationRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)

        result = NFTSaleService.simulation_gacha(
            nft_sale_package_id=serializer.validated_data['nft_sale_package_id'], count=serializer.validated_data['count'])

        return Response(data=result, status=status.HTTP_200_OK)

class MarketNftPackageActiveSaleAPIView(APIView):

    def get(self, request: Request):

        return Response(data=NFTSaleService.get_active_packages(), status=status.HTTP_200_OK)