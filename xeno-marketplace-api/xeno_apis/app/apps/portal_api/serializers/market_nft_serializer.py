from rest_framework import serializers


class MarketNFTSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    nft_id = serializers.IntegerField(source='nft.id')
    name = serializers.CharField(source='nft.name')
    nft_type_id = serializers.IntegerField(source='nft.nft_type_id')
    serial_id = serializers.CharField(source='nft.serial_id', allow_null=True)
    nft_token_id = serializers.IntegerField(
        source='nft.nft_token_id', allow_null=True)
    token_id = serializers.IntegerField(source='token')
    selling_price = serializers.FloatField()
    status = serializers.CharField(source='nft.status')
    reference_id = serializers.IntegerField(source='nft.reference_id',
                                            allow_null=True)  # 暫定対応 allow_null=True
    metadata_uri = serializers.CharField(source='nft.metadata_uri')
    ipfs_image_uri = serializers.CharField(
        source='nft.ipfs_image_uri', allow_null=True)
    local_image_uri1 = serializers.CharField(source='nft.local_image_uri1')
    local_image_uri2 = serializers.CharField(source='nft.local_image_uri2')
    owner_user_id = serializers.CharField(source='nft.owner_id.hex')
    is_nft = serializers.BooleanField(source='nft.is_nft')
    details = serializers.DictField(required=False)
    created_at = serializers.DateTimeField(source='nft.created_at', allow_null=True)
    updated_at = serializers.DateTimeField(source='nft.updated_at', allow_null=True)
