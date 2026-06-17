from rest_framework import views, status
from rest_framework.response import Response
from apps.core.nft_listing_service import NftListingService
from apps.portal_api.serializers.nft_listing_serializer import FloorPricePerTypeSerializer


class MarketNftFloorPriceView(views.APIView):

    def get(self, request):
        floor_price = NftListingService.get_floor_price()

        serializer = FloorPricePerTypeSerializer(
            floor_price, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)
