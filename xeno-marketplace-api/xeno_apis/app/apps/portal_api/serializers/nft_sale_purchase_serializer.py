from rest_framework import serializers
from apps.portal_api.models.nft_sale_package import NFTSalePackage


class NFTSalePackagePurchaseRequestSerializer(serializers.Serializer):
    nft_sale_package_id = serializers.IntegerField()

