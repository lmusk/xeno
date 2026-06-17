from rest_framework import serializers


class UserTempUserSerializer(serializers.Serializer):
    '''仮ユーザ作成'''
    game_user_id = serializers.CharField()
