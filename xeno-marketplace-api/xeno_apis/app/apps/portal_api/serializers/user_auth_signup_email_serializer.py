from rest_framework import serializers


class UserAuthSignupEmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
    verification_code = serializers.CharField()
    country_code = serializers.CharField(required=False)
