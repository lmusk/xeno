from rest_framework import serializers
from apps.portal_api.models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        exclude = ['password', 'auth_token', 'created_at', 'updated_at']

    id = serializers.SerializerMethodField()

    def get_id(self, instance):
        return instance.id.hex
