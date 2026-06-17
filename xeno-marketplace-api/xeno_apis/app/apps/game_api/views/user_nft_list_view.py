

from apps.core import UserService
from apps.game_api.core.authentication import GameAPIAuthentication
from apps.game_api.serializers import UserNFTListResponseSerializer
from apps.portal_api import models
from rest_framework import generics
from django_filters import rest_framework as filters


class UserNFTAPIView(generics.ListAPIView):
    authentication_classes = [GameAPIAuthentication]

    class Meta:
        model = models.NFT
        fields = '__all__'

    serializer_class = UserNFTListResponseSerializer
    filter_backends = [filters.DjangoFilterBackend]

    def get_queryset(self):
        seralizer = self.serializer_class(data=self.request.data)
        seralizer.is_valid(raise_exception=True)

        user = UserService.get(**seralizer.data)
        nft_list = models.NFT.objects.filter(nft__owner_id=user.id)
        return nft_list.order_by('-created_at', '-id')
