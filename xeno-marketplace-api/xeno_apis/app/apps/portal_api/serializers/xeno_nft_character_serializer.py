from rest_framework import serializers
from apps.portal_api.models import XenoNFT_NFTUnitT


class XenoNFTCharactorSerializer(serializers.ModelSerializer):
    class Meta:
        model = XenoNFT_NFTUnitT
        field = '__all__'
        read_only = '__all__'

