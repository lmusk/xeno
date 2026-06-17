from rest_framework import serializers


class UserRegisterPostSerializer(serializers.Serializer):
    email = serializers.EmailField()
    language = serializers.CharField()


class UserRegisterPutSerializer(serializers.Serializer):
    game_user_id = serializers.CharField()
    email = serializers.EmailField()
    verification_code = serializers.CharField()
