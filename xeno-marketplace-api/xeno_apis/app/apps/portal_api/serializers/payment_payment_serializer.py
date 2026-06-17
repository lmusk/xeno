from rest_framework import serializers


class PaymentPaymentSerializer(serializers.Serializer):
    id = serializers.CharField()
    access_id = serializers.CharField()
    point = serializers.FloatField(required=False)
    amount = serializers.IntegerField(required=False)  # Yen
    token_id = serializers.IntegerField(required=False)
    forter_token_cookie = serializers.CharField(required=False)
    card_id = serializers.CharField(required=False)
    card_token = serializers.CharField(required=False)
    succeeded_uri = serializers.URLField()
    failed_uri = serializers.URLField()
