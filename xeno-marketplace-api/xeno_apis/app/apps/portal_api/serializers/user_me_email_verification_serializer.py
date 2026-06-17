from rest_framework import serializers


class UserMeEmailVerificationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    language = serializers.CharField(required=False)
