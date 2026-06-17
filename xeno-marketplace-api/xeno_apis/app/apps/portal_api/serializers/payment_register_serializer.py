from rest_framework import serializers


class PaymentRegisterSerializer(serializers.Serializer):
    token_id = serializers.IntegerField()
    point = serializers.DecimalField(decimal_places=20, max_digits=50)
    amount = serializers.IntegerField()  # Yen


class PaymentRegisterResponseSerializer(serializers.Serializer):
    id = serializers.CharField()
    access_id = serializers.CharField()
    point = serializers.FloatField()
    token_id = serializers.IntegerField()
    amount = serializers.IntegerField()  # Yen
