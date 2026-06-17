from rest_framework import serializers


class ESWUserNFTSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField(source='nft.name')
    serial_id = serializers.CharField(source='nft.serial_id', allow_null=True)
    owner_id = serializers.CharField(source='nft.owner_id.hex')
    image_path = serializers.CharField(source='nft.image_path')
    created_at = serializers.DateTimeField(source='nft.created_at', allow_null=True)
