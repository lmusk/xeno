from rest_framework import serializers


class UserNFTArweaveDeploySerializer(serializers.Serializer):
    nft_token_id = serializers.IntegerField()
