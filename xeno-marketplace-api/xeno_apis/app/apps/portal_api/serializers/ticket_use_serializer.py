from rest_framework import serializers
from apps.portal_api.models.ticket_user_balance import TicketUserBalance

class TicketUseRequestSerializer(serializers.Serializer):
    ticket_id = serializers.IntegerField()
    nft_sale_package_id = serializers.IntegerField()
    
    
class TicketUseResponseSerializer(serializers.ModelSerializer):
    ticket_id = serializers.IntegerField()
    nft_sale_package_id = serializers.IntegerField()