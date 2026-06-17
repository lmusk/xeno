from rest_framework import serializers


class UserTokenTransactionSerializer(serializers.Serializer):
    division = serializers.CharField(required=False)


class UserTokenTransactionResponseSerializer(serializers.Serializer):
    division = serializers.CharField()
    deposit_id = serializers.IntegerField(required=False)
    withdraw_id = serializers.IntegerField(required=False)
    user_id = serializers.UUIDField(format='hex')
    token_id = serializers.IntegerField()
    amount = serializers.FloatField()
    withdraw_fee = serializers.FloatField(required=False)
    deposit_status = serializers.CharField(required=False)
    withdraw_status = serializers.CharField(required=False)
    tx_hash = serializers.CharField(required=False)
    chain_id = serializers.IntegerField(required=False)
    created_at = serializers.DateTimeField()
    jpy_amount = serializers.FloatField(required=False)
    status = serializers.CharField(required=False)
    payment_method = serializers.CharField(required=False)
    convert_rate = serializers.FloatField(required=False)
    token_amount = serializers.FloatField(required=False)
    token_symbol = serializers.CharField(required=False)
