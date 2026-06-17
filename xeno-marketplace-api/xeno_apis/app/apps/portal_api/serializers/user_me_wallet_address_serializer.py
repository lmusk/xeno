from rest_framework import serializers


class UserMeWalletAddressSerializer(serializers.Serializer):
    wallet_address = serializers.CharField(
        min_length=40,
        max_length=255,
    )

    signature = serializers.CharField(
        max_length=255,
    )
