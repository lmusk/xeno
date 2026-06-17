from rest_framework import serializers


class UserMeWalletAddressVerificationSerializer(serializers.Serializer):
    wallet_address = serializers.CharField(
        min_length=40,
        max_length=255,
    )
