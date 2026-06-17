from rest_framework import serializers
from apps.portal_api.models import NFT


class NFTSerializer(serializers.ModelSerializer):
    class Meta:
        model = NFT
        exclude = ['local_image_path1',
                   'local_image_path2',
                   'owner',
                   'nft_type',
                   'name',
                   'created_at',
                   'updated_at']

    local_image_uri1 = serializers.SerializerMethodField()
    local_image_uri2 = serializers.SerializerMethodField()
    nft_type_id = serializers.IntegerField(source='nft_type.id')
    owner_user_id = serializers.UUIDField(source='owner.id', format='hex')

    def get_local_image_uri1(self, model: NFT):
        return model.local_image_uri1

    def get_local_image_uri2(self, model: NFT):
        return model.local_image_uri2


class NFTDetailResponseSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField(allow_null=True)
    serial_id = serializers.CharField(allow_null=True)
    nft_token_id = serializers.IntegerField(allow_null=True)
    nft_type_id = serializers.IntegerField()
    reference_id = serializers.IntegerField(
        allow_null=True)  # 暫定対応 allow_null=True
    metadata_uri = serializers.CharField(allow_null=True)
    ipfs_image_uri = serializers.CharField(allow_null=True)
    local_image_uri1 = serializers.CharField(allow_null=True)
    local_image_uri2 = serializers.CharField()
    owner_user_id = serializers.CharField()
    status = serializers.CharField()
    is_nft = serializers.BooleanField()
    selling_price = serializers.FloatField(allow_null=True)
    purchased_at = serializers.DateTimeField(allow_null=True)
    details = serializers.DictField(required=False)
    nft_distribution_source = serializers.CharField(allow_null=True)
    box_type = serializers.IntegerField(required=False, allow_null=True)
    user_treasure_chest_id = serializers.IntegerField(required=False, allow_null=True)
    box_expire_time = serializers.DateTimeField(required=False, allow_null=True)
    created_at = serializers.DateTimeField(required=False)
    updated_at = serializers.DateTimeField(required= False, allow_null=True)

