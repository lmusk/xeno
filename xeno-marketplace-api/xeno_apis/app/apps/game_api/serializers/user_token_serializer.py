from rest_framework import serializers


class UserTokenSerializer(serializers.Serializer):
    '''保有TOKEN取得'''
    game_user_id = serializers.CharField(required=False)
    common_user_id = serializers.CharField(required=False)
