from rest_framework import serializers
from apps.portal_api.models import UserLoginVerificationToken


class UserAuthEmailVerificationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    language = serializers.CharField(required=False)
