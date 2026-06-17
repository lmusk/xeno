from rest_framework import serializers
from apps.portal_api.models import NFTListingHistory


class NFTListingHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = NFTListingHistory
        fields = '__all__'
        read_only = ['created_at']
