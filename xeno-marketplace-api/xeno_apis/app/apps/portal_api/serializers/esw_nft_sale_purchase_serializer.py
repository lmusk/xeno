from rest_framework import serializers
from apps.portal_api.models.esw_nft_sale_package import ESWNFTSalePackage


class ESWNFTSalePackagePurchaseRequestSerializer(serializers.Serializer):
    esw_nft_sale_package_id = serializers.IntegerField()

