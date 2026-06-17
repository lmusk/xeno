from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers.esw_nft_sale_price_serializer import ESWNFTSalePackagePriceRequestSerializer, ESWNFTSalePackagePriceSerializer
from apps.portal_api.serializers.esw_nft_sale_purchase_serializer import ESWNFTSalePackagePurchaseRequestSerializer
from apps.portal_api.serializers.esw_nft_sale_simulation_serializer import ESWNFTSalePackageSimulationRequestSerializer
from apps.portal_api.serializers.esw_nft_sale_package_content_balance_serializer import ESWNFTPackageContentBalanceRequestSerializer
from apps.portal_api.serializers.esw_nft_sale_package_content_balance_single_serializer import ESWNFTPackageContentBalanceSingleRequestSerializer
from apps.core.esw_nft_sale_service import ESWNFTSaleService
from apps.portal_api.models import ESWNFT ,ESWNFTImagePath

class ESWMarketNFTPackagePriceAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):

        serializer = ESWNFTSalePackagePriceRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)

        price = ESWNFTSaleService.get(
            esw_nft_sale_package_id=serializer.validated_data['id'])

        if price is not None:
            serializer = ESWNFTSalePackagePriceSerializer(
                price)
            return Response(data=serializer.data, status=status.HTTP_200_OK)
        else:
            return Response(data={'price': 0}, status=status.HTTP_200_OK)


class ESWMarketNFTPackagePurchaseAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):

        serializer = ESWNFTSalePackagePurchaseRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nfts = ESWNFTSaleService.buy_package(
            esw_nft_sale_package_id=serializer.validated_data['esw_nft_sale_package_id'], user=request.user)

        list_nfts = []
        for nft in nfts:
            image_path = ESWNFTImagePath.objects.get(
                id=nft.image_path_id)
            nft = {
                'id': nft.id,
                'name': nft.name,
                'name_en': nft.name_en,
                'serial_id': nft.serial_id,
                'owner_id': nft.owner_id,
                'image_path':  image_path.image_path,
                'image_path_en':  image_path.image_path_en,
                'created_at': nft.created_at,
            }
            list_nfts.append(nft)

        return Response(data=list_nfts, status=status.HTTP_200_OK)


class ESWMarketNFTPackageContentBalanceAPIView(APIView):

    def get(self, request: Request):

        serializer = ESWNFTPackageContentBalanceRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)
        
        return Response(data={'balance': ESWNFTSaleService.get_package_content_balance(
            esw_nft_sale_package_content_id=serializer.validated_data['esw_nft_sale_package_content_id']
        )}, status=status.HTTP_200_OK)
        
        
class ESWMarketNFTPackageContentBalanceSingleAPIView(APIView):
    
    def get(self, request: Request):

        serializer = ESWNFTPackageContentBalanceSingleRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)
        
        return Response(data={'balance': ESWNFTSaleService.get_package_content_balance_single(
            esw_nft_sale_package_content_detail_id=serializer.validated_data['esw_nft_sale_package_content_detail_id']
        )}, status=status.HTTP_200_OK)
        

class ESWMarketNFTPackageSimulationAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):

        serializer = ESWNFTSalePackageSimulationRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)
        
        count = int(request.query_params['count'])
        result = ESWNFTSaleService.simulation_gacha(
            esw_nft_sale_package_id=serializer.validated_data['esw_nft_sale_package_id'], count=count)

        return Response(data=result, status=status.HTTP_200_OK)


class ESWMarketNFTPackageActiveSaleAPIView(APIView):

    def get(self, request: Request):

        return Response(data=ESWNFTSaleService.get_active_packages(), status=status.HTTP_200_OK)