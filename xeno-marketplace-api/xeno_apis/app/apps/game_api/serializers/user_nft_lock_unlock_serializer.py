from rest_framework import serializers


class UserNFTLockUnlockSerializer(serializers.Serializer):
    nft_token_id = serializers.IntegerField()
