from rest_framework import serializers


class NftPackageContentBalanceRequestSerializer(serializers.Serializer):
    nft_sale_package_content_id = serializers.IntegerField()