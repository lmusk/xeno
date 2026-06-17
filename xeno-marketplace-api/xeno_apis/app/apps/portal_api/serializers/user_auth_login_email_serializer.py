from rest_framework import serializers


class UserAuthLoginEmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
    verification_code = serializers.CharField()
