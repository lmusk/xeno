from rest_framework import serializers


class PaymentAddCardSerializer(serializers.Serializer):
    default = serializers.BooleanField()

    # トークン（fincodeJSのカードトークン発行より返却される値）
    card_token = serializers.CharField()


class PaymentGetCardsSerializer(serializers.Serializer):
    pass


class PaymentDeleteCardSerializer(serializers.Serializer):
    card_id = serializers.CharField()
