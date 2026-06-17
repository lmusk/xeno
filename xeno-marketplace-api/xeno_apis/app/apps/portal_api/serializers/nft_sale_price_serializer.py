from rest_framework import serializers
from apps.portal_api.models.nft_sale_package import NFTSalePackage


class NFTSalePackagePriceRequestSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField()

    class Meta:
        model = NFTSalePackage
        fields = ['id']  # シリアライズするフィールドを指定


class NFTSalePackagePriceSerializer(serializers.Serializer):
    price = serializers.IntegerField()

    class Meta:
        model = NFTSalePackage
        fields = ['price']  # シリアライズするフィールドを指定
