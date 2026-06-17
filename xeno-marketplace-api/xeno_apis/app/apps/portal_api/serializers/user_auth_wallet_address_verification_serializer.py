from rest_framework import serializers


class UserAuthWalletAddressVerificationSerializer(serializers.Serializer):
    wallet_address = serializers.CharField(
        min_length=40,
        max_length=255,
    )
