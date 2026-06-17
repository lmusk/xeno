from rest_framework import serializers
from apps.portal_api.models.nft_sale_package import NFTSalePackage


class NFTSalePackageSimulationRequestSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField()

    class Meta:
        model = NFTSalePackage
        fields = ['id']  # シリアライズするフィールドを指定