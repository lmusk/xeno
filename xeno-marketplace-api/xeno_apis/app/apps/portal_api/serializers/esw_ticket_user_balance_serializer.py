from rest_framework import serializers
from apps.portal_api.models.esw_ticket_user_balance import ESWTicketUserBalance


class ESWTicketUserBalanceRequestSerializer(serializers.ModelSerializer):
    esw_ticket_id = serializers.IntegerField()

    class Meta:
        model = ESWTicketUserBalance  # モデルを指定
        fields = ['esw_ticket_id']  # シリアライズするフィールドを指定

class ESWTicketUserBalanceResponseSerializer(serializers.ModelSerializer):
    balance = serializers.IntegerField()

    class Meta:
        model = ESWTicketUserBalance
        fields = ['balance']
