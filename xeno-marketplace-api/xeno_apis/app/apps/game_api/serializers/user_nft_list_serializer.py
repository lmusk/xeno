from rest_framework import serializers

from apps.portal_api.models import NFT


class UserNFTListSerializer(serializers.Serializer):
    game_user_id = serializers.CharField(required=False)
    common_user_id = serializers.CharField(required=False)
    nft_type = serializers.IntegerField()


class UserNFTListResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = NFT
        exclude = ['local_image_path1', 'local_image_path2', 'owner']

    game_user_id = serializers.CharField(required=False)
    common_user_id = serializers.CharField(required=False)
    nft_type = serializers.IntegerField(required=False, source="nft_type.id")
    page = serializers.IntegerField(required=False, min_value=1)
    page_size = serializers.IntegerField(required=False, min_value=1)

    owner_user_id = serializers.UUIDField(source='owner.id', format='hex')

    local_image_uri1 = serializers.SerializerMethodField(read_only=True)
    local_image_uri2 = serializers.SerializerMethodField(read_only=True)

    def get_local_image_uri1(self, model: NFT):
        return model.local_image_uri1

    def get_local_image_uri2(self, model: NFT):
        return model.local_image_uri2
