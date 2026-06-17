from rest_framework import serializers
from apps.portal_api.models import UserBalance


class UserTokenEarnSerializer(serializers.Serializer):
    '''TOKEN付与'''
    game_user_id = serializers.CharField(required=False)
    common_user_id = serializers.CharField(required=False)
    token_id = serializers.IntegerField()
    amount = serializers.DecimalField(decimal_places=20, max_digits=50, min_value=0)
    division = serializers.IntegerField()
    platform_id = serializers.IntegerField(min_value=1, max_value=3, required=False)


class UserTokenEarnResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserBalance
        fields = [
            'token_id',
            'token_code',
            'credit_card_buy_amount',
            'crypto_buy_amount',
            'ios_charge_amount',
            'android_charge_amount',
            'earn_bonus_amount',
            'earn_amount',
        ]

    token_id = serializers.IntegerField(source='token.id')
    token_code = serializers.CharField(source='token.token_code')
    credit_card_buy_amount = serializers.FloatField()
    crypto_buy_amount = serializers.FloatField()
    ios_charge_amount = serializers.FloatField()
    android_charge_amount = serializers.FloatField()
    earn_bonus_amount = serializers.FloatField()
    earn_amount = serializers.FloatField()
