from rest_framework import serializers


class UserAuthSignupEmailVerificationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    language = serializers.CharField(required=False)
