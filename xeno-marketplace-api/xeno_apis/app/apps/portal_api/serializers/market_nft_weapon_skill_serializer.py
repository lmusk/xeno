from rest_framework import serializers


class MarketNFTWeaponSkillSerializer(serializers.Serializer):
    passive_id = serializers.IntegerField()
    name_jp = serializers.CharField()
    name_en = serializers.CharField()
