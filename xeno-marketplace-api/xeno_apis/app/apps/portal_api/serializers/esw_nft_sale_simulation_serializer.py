from rest_framework import serializers
from apps.portal_api.models.esw_nft_sale_package import ESWNFTSalePackage


class ESWNFTSalePackageSimulationRequestSerializer(serializers.ModelSerializer):
    esw_nft_sale_package_id = serializers.IntegerField()

    class Meta:
        model = ESWNFTSalePackage
        fields = ['esw_nft_sale_package_id']  # シリアライズするフィールドを指定