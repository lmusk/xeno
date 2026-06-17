from django.http import Http404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.portal_api.models import NFT
from apps.portal_api.serializers import NFTSerializer
from django.shortcuts import get_object_or_404


class UserNFTCloseAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def put(self, request: Request, pk: int):
        nft = get_object_or_404(NFT, pk=pk)
        if nft.status == NFT.Status.CLOSED:
            return Response(NFTSerializer(instance=nft).data, status.HTTP_200_OK)
        if nft.status != NFT.Status.OPEN:
            raise Http404
        nft.status = NFT.Status.CLOSED
        nft.save()

        return Response(NFTSerializer(instance=nft).data, status.HTTP_200_OK)
