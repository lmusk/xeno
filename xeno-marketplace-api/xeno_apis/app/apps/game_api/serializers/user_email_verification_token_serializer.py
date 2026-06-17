from rest_framework import serializers


class UserEmailVerificationTokenSerializer(serializers.Serializer):
    '''メールアドレス認証コード発行'''
    game_user_id = serializers.CharField()
    mail_address = serializers.EmailField()
    language = serializers.CharField(required=False)
