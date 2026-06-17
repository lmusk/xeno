from rest_framework import serializers


class Payment3DSCallbackSerializer(serializers.Serializer):
    MD = serializers.CharField(source='access_id')
    param = serializers.CharField(allow_blank=True)
    event = serializers.CharField()