from rest_framework import serializers
from apps.portal_api.models import UserBalance


class UserTokenUseSerializer(serializers.Serializer):
    '''TOKEN消費'''
    game_user_id = serializers.CharField(required=False)
    common_user_id = serializers.CharField(required=False)
    token_id = serializers.IntegerField()
    amount = serializers.DecimalField(decimal_places=20, max_digits=50, min_value=0)
    platform_id = serializers.IntegerField(min_value=1, max_value=3)
    
    
class UserTokenUseResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserBalance
        fields = [
            'token_id',
            'token_code',
            'amount',
        ]

    token_id = serializers.IntegerField(source='token.id')
    token_code = serializers.CharField(source='token.token_code')
    amount = serializers.FloatField(source='balance')