from rest_framework import serializers


class UserNFTQuantitiesSerializer(serializers.Serializer):
    nft_type_id = serializers.IntegerField()
    nft_type_code = serializers.CharField()
    quantity = serializers.IntegerField()
