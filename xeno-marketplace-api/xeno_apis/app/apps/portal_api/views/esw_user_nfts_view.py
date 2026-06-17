from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core import ESWNFTService
from apps.core.esw_nft_service import *
from apps.portal_api.serializers import ESWUserNFTSerializer
from apps.core.authentication import JWTAuthentication


class ESWUserNFTListAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    serializer_class = ESWUserNFTSerializer

    def get(self, request: Request):
        esw_user_nfts = ESWNFTService.get_nfts(**self.request.query_params, user=self.request.user)   
        return Response(data=esw_user_nfts, status=status.HTTP_200_OK)