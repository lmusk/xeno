from rest_framework import serializers


class UserNFTTransactionSerializer(serializers.Serializer):
    deposit_id = serializers.IntegerField(required=False)
    withdraw_id = serializers.IntegerField(required=False)
    trade_id = serializers.IntegerField(required=False)
    sale_id = serializers.IntegerField(required=False)
    type = serializers.CharField()
    route = serializers.CharField(required=False)
    status = serializers.CharField()
    tx_hash = serializers.CharField(required=False)
    chain_id = serializers.IntegerField(required=False)
    amount = serializers.FloatField(required=False)
    token = serializers.CharField(required=False)
    nft_token_id = serializers.IntegerField(required=False)
    created_at = serializers.DateTimeField()
