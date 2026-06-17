from rest_framework import serializers
from apps.portal_api.models import UserLoginHistory


class UserLoginHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = UserLoginHistory
        fields = '__all__'
