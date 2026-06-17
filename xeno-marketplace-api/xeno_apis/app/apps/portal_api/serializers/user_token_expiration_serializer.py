from rest_framework import serializers
from apps.portal_api.models import UserTokenExpiration


class UserTokenExpirationSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserTokenExpiration
        fields = [
            'remain_amount',
            'token',
            'expiration_date',
        ]
