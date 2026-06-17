from rest_framework import generics

from apps.core.authentication import JWTAuthentication
from apps.portal_api.models import NFTListingHistory
from apps.portal_api.serializers import MarketNFTTransactionSerializer


class UserMarketTransactionAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]
    serializer_class = MarketNFTTransactionSerializer

    def get_queryset(self):
        user = self.request.user

        division = self.request.query_params.get('division')
        param_from = self.request.query_params.get('from_date')
        param_to = self.request.query_params.get('to_date')

        queryset = NFTListingHistory.objects.filter(user=user)
        if division:
            queryset = queryset.filter(status=division)

        if param_from and param_to:
            queryset = queryset.filter(created_at__range=[param_from, param_to])
        elif param_from:
            queryset = queryset.filter(created_at__gte=param_from)
        elif param_to:
            queryset = queryset.filter(created_at__lte=param_to)

        return queryset.order_by('-created_at', '-id')
