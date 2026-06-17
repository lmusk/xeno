from rest_framework import serializers


class UserNFTBurnSerializer(serializers.Serializer):
    nft_token_id = serializers.IntegerField()
