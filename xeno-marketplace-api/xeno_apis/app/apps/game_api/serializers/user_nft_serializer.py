from rest_framework import serializers
from apps.portal_api.models import NFT


class UserNFTSerializer(serializers.Serializer):
    '''NFT付与'''
    game_user_id = serializers.CharField(required=False)
    common_user_id = serializers.CharField(required=False)
    nft_type = serializers.IntegerField()
    reference_id = serializers.IntegerField()
    serial_id = serializers.CharField()
    metadata_uri = serializers.URLField()
    ipfs_image_uri = serializers.URLField()  # 枠ありイメージ
    local_image_uri = serializers.URLField()  # 枠なしイメージ


class UserNFTResponseSerializer(serializers.ModelSerializer):
    nft_id = serializers.IntegerField(source='id')
    owner_user_id = serializers.UUIDField(source='owner.id', format='hex')

    class Meta:
        model = NFT
        fields = [
            'nft_id',
            'nft_token_id',
            'nft_type',
            'reference_id',
            'serial_id',
            'metadata_uri',
            'ipfs_image_uri',
            'local_image_uri1',
            'local_image_uri2',
            'owner_user_id',
        ]
