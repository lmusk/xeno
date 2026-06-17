from rest_framework import serializers
from apps.portal_api.models.esw_ticket_user_balance import ESWTicketUserBalance

class ESWTicketUseRequestSerializer(serializers.Serializer):
    esw_ticket_id = serializers.IntegerField()
    esw_nft_sale_package_id = serializers.IntegerField()
    
    
class ESWTicketUseResponseSerializer(serializers.ModelSerializer):
    esw_ticket_id = serializers.IntegerField()
    esw_nft_sale_package_id = serializers.IntegerField()