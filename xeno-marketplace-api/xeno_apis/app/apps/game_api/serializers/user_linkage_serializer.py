from rest_framework import serializers


class UserLinkageSerializer(serializers.Serializer):
    game_user_id = serializers.CharField()
    verification_code = serializers.CharField()
