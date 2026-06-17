from apps.portal_api.models import NFTListing
from apps.portal_api.serializers import MarketNFTSerializer
from apps.core.authentication import JWTAuthentication
from rest_framework import generics
from django_filters import rest_framework as filters


class UserMarketTransactionAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]

    serializer_class = MarketNFTSerializer
    filter_backends = [filters.DjangoFilterBackend]

    def get_queryset(self):
        user = self.request.user

        param_from = self.request.query_params.get('from_date')
        param_to = self.request.query_params.get('to_date')

        nft_listing = NFTListing.objects.filter(nft__owner_id=user.id)

        if param_from and param_to:
            nft_listing = nft_listing.filter(
                created_at__range=[param_from, param_to])
        elif param_from:
            nft_listing = nft_listing.filter(created_at__gte=param_from)
        elif param_to:
            nft_listing = nft_listing.filter(created_at__lte=param_to)

        return nft_listing.order_by('-created_at', '-id')
