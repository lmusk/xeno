from rest_framework import serializers
from apps.portal_api.models.esw_nft_sale_package import ESWNFTSalePackage


class ESWNFTSalePackagePriceRequestSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField()

    class Meta:
        model = ESWNFTSalePackage
        fields = ['id']  # シリアライズするフィールドを指定


class ESWNFTSalePackagePriceSerializer(serializers.Serializer):
    price = serializers.IntegerField()

    class Meta:
        model = ESWNFTSalePackage
        fields = ['price']  # シリアライズするフィールドを指定
