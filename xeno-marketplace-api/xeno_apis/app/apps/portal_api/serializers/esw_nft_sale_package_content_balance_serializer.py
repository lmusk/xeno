from rest_framework import serializers


class ESWNFTPackageContentBalanceRequestSerializer(serializers.Serializer):
    esw_nft_sale_package_content_id = serializers.IntegerField()