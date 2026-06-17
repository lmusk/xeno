from rest_framework import serializers


class MarketNFTTransactionSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    division = serializers.CharField(source='status')
    nft_id = serializers.IntegerField(source='nft.id')
    nft_type_id = serializers.IntegerField(source='nft.nft_type_id')
    reference_id = serializers.IntegerField(source='nft.reference_id',
                                            allow_null=True)  # 暫定対応 allow_null=True
    serial_id = serializers.CharField(source='nft.serial_id', allow_null=True)
    nft_token_id = serializers.IntegerField(
        source='nft.nft_token_id', allow_null=True)
    token_id = serializers.IntegerField()
    price = serializers.FloatField(source='selling_price')
    metadata_uri = serializers.CharField(source='nft.metadata_uri')
    ipfs_image_uri = serializers.CharField(
        source='nft.ipfs_image_uri', allow_null=True)
    local_image_uri1 = serializers.CharField(source='nft.local_image_uri1')
    local_image_uri2 = serializers.CharField(source='nft.local_image_uri2')
    is_nft = serializers.BooleanField(source='nft.is_nft')
    created_at = serializers.DateTimeField()
