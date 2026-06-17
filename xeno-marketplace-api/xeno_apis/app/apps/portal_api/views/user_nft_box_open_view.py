from django.db import transaction

from apps.core import NFTService
from apps.core.exceptions import NFTNotFoundException
from apps.core.open_nft_box_service import OpenNFTBoxService
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from apps.core.authentication import JWTAuthentication
from rest_framework import status

from apps.portal_api.models import NFT, NFTType
from apps.portal_api.serializers import NFTDetailResponseSerializer


class UserNFTBoxOpenAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        nft_id = request.query_params.get('nft_id')
        if nft_id:
            try:
                NFT.objects.get(id=nft_id,
                                owner=request.user,
                                nft_type=NFTType.objects.get(code=NFTType.Code.NFT_BOX),
                                status=NFT.Status.OPEN)
            except NFT.DoesNotExist:
                raise NFTNotFoundException()

            return Response(data=OpenNFTBoxService.get_cost(game_user_id=0, user_treasure_chest_id=0),
                            status=status.HTTP_200_OK)
        else:
            return Response(data=OpenNFTBoxService.get_cost(game_user_id=request.query_params.get('game_user_id'),
                                                            user_treasure_chest_id=request.query_params.get(
                                                                'user_treasure_chest_id')),
                            status=status.HTTP_200_OK)

    def post(self, request: Request):
        nft_id = request.data.get('nft_id')
        if nft_id:
            nft = None
            try:
                nft = NFT.objects.get(id=nft_id,
                                      owner=request.user,
                                      nft_type=NFTType.objects.get(code=NFTType.Code.NFT_BOX),
                                      status=NFT.Status.OPEN)
            except NFT.DoesNotExist:
                raise NFTNotFoundException()

            with transaction.atomic():
                nft_token_id = OpenNFTBoxService.open_box(nft_box=nft, user=request.user, data=request.data)
                nft = NFT.objects.get(nft_token_id=nft_token_id, owner=request.user)
                data = NFTService.get_datail_dict(id=nft.id, user=request.user)
                # data = NFTService.nft_to_dict(nft, need_detail=False)
                serializer = NFTDetailResponseSerializer(data=data)
                serializer.is_valid(raise_exception=True)
                return Response(data=serializer.data, status=status.HTTP_200_OK)
        else:
            with transaction.atomic():
                nft_token_id = OpenNFTBoxService.game_open_box(game_user_id=request.data.get('game_user_id'),
                                                               user_treasure_chest_id=request.data.get(
                                                                   'user_treasure_chest_id'))
                nft = NFT.objects.get(nft_token_id=nft_token_id, owner=request.user)
                data = NFTService.get_datail_dict(id=nft.id, user=request.user)
                # data = NFTService.nft_to_dict(nft, need_detail=False)
                serializer = NFTDetailResponseSerializer(data=data)
                serializer.is_valid(raise_exception=True)
                return Response(data=serializer.data, status=status.HTTP_200_OK)
