from rest_framework import serializers
from apps.portal_api.models import NFTType


class NFTTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = NFTType
        exclude = ['created_at', 'updated_at']
