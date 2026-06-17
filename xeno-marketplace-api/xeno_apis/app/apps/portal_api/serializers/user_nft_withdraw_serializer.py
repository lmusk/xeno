from rest_framework import serializers

from apps.portal_api.models import NFTWithdrawal


class UserNFTWithdrawSerializer(serializers.Serializer):
    fee_token_id = serializers.IntegerField(
        required=False)  # required=False は後で消す


# Deprecated あとで消す
class UserNFTWithdrawDeprecatedSerializer(serializers.Serializer):
    nft_id = serializers.IntegerField()
    fee_token_id = serializers.IntegerField(
        required=False)  # required=False は後で消す


class UserNFTWithdrawRsponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = NFTWithdrawal
        exclude = ['user', 'nft', 'fee_token',
                   'nft_withdrawal_fee', 'created_at', 'updated_at']

    fee_token_id = serializers.IntegerField()
    withdraw_fee = serializers.FloatField()
    user_id = serializers.CharField(source='user.id.hex')
    nft_id = serializers.IntegerField(source='nft.id')
