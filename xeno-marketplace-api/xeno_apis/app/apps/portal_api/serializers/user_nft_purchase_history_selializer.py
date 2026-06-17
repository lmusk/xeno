from rest_framework import serializers
from apps.portal_api.models import NFTSalePurchaseHistory


class UserNFTPurchaseHistorySelializer(serializers.ModelSerializer):
    class Meta:
        model = NFTSalePurchaseHistory
        exclude = ['nft_sale', 'package_id',
                   'user', 'created_at', 'updated_at']

    sale_name = serializers.CharField(source='nft_sale.name')
    amount = serializers.FloatField()
    purchase_time = serializers.DateTimeField(source='created_at')
