from rest_framework import serializers
from apps.portal_api.models import NFT


class MarknetNFTBuySerializer(serializers.Serializer):
    price = serializers.DecimalField(decimal_places=20, max_digits=50)
