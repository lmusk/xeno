from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers.esw_ticket_use_serializer import ESWTicketUseRequestSerializer
from apps.core.esw_ticket_service import ESWTicketService
from apps.portal_api.models import ESWNFTImagePath


class ESWMarketNFTTicketUseAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):

        serializer = ESWTicketUseRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft = ESWTicketService.use_ticket(
            esw_ticket_id=serializer.validated_data['esw_ticket_id'], esw_nft_sale_package_id=serializer.validated_data['esw_nft_sale_package_id'], user=request.user)
        
        list_nfts = []

        image_path = ESWNFTImagePath.objects.get(
            id=nft.image_path_id)
        _nft = {
            'id': nft.id,
            'name': nft.name,
            'name_en': nft.name_en,
            'serial_id': nft.serial_id,
            'owner_id': nft.owner_id,
            'image_path':  image_path.image_path,
            'image_path_en':  image_path.image_path_en,
            'created_at': nft.created_at,
        }
        list_nfts.append(_nft)

        return Response(data=list_nfts, status=status.HTTP_200_OK)
