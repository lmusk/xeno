from rest_framework import serializers

from apps.portal_api.models import CurrencyExchangeRate


class CurrencyExchangeRateSerializer(serializers.Serializer):
    symbol = serializers.CharField()


class CurrencyExchangeRateResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = CurrencyExchangeRate
        fields = [
            'symbol',
            'rate',
            'rate_timestamp'
        ]
