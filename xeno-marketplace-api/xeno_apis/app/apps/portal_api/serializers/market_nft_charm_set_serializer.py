from rest_framework import serializers


class MarketNFTCharmSetSerializer(serializers.Serializer):
    charm_set_id = serializers.IntegerField()
    name_jp = serializers.CharField()
    name_en = serializers.CharField()
