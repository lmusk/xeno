from apps.core import NFTService
from apps.portal_api.serializers import UserNFTPurchaseHistorySelializer
from apps.core.authentication import JWTAuthentication
from rest_framework import generics


class UserNFTPurchaseHistoryAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]
    serializer_class = UserNFTPurchaseHistorySelializer

    def get_queryset(self):
        return NFTService.sale_purchase_histories_queryset(user=self.request.user)
