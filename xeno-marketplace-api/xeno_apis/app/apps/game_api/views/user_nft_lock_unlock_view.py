from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.game_api.core.authentication import GameAPIAuthentication, auth_write_required
from apps.game_api.serializers import UserNFTLockUnlockSerializer
from apps.portal_api.models import NFT
from apps.core.exceptions import XenoException
from apps.portal_api.serializers import NFTSerializer
from django.http import Http404

class UserNFTLockUnlockAPIView(APIView):
    authentication_classes = [GameAPIAuthentication]

    @auth_write_required
    def put(self, request: Request, lock_unlock):
        serializer = UserNFTLockUnlockSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft = get_object_or_404(NFT, **serializer.data)

        if lock_unlock == 'lock':
            if nft.status == NFT.Status.GAME_LOCK:
                return Response(NFTSerializer(instance=nft).data, status.HTTP_200_OK)
            if nft.status != NFT.Status.OPEN:
                raise XenoException('NFT status is not OPEN')
            nft.status = NFT.Status.GAME_LOCK
        elif lock_unlock == 'unlock':
            if nft.status == NFT.Status.OPEN:
                return Response(NFTSerializer(instance=nft).data, status.HTTP_200_OK)
            if nft.status != NFT.Status.GAME_LOCK:
                raise XenoException('NFT status is not GAME_LOCK')
            nft.status = NFT.Status.OPEN
        else:
            raise Http404

        nft.save()

        return Response(NFTSerializer(instance=nft).data, status.HTTP_200_OK)
