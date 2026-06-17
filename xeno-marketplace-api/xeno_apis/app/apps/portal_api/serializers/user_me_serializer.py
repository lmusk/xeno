from rest_framework import serializers
from apps.portal_api.models import User


class UserMeSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = '__all__'
        read_only_fields = ['login_enabled', 'withdraw_enabled',
                            'status', 'created_at', 'updated_at']
