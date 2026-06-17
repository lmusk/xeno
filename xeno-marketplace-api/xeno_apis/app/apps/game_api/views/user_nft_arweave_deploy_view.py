from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.nft_service import NFTService
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.game_api.serializers import UserNFTArweaveDeploySerializer


class UserNFTArweaveDeplopyAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def post(self, request: Request):
        seriazlier = UserNFTArweaveDeploySerializer(data=request.data)
        seriazlier.is_valid(raise_exception=True)

        NFTService.arweave_deploy(**seriazlier.data)

        return Response(status=status.HTTP_202_ACCEPTED)
