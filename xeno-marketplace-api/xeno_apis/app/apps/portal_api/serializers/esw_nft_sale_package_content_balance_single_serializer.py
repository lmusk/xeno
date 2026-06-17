from rest_framework import serializers


class ESWNFTPackageContentBalanceSingleRequestSerializer(serializers.Serializer):
    esw_nft_sale_package_content_detail_id = serializers.IntegerField()