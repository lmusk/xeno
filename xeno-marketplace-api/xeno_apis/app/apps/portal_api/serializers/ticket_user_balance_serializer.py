from rest_framework import serializers
from apps.portal_api.models.ticket_user_balance import TicketUserBalance


class TicketUserBalanceRequestSerializer(serializers.ModelSerializer):
    ticket_id = serializers.IntegerField()

    class Meta:
        model = TicketUserBalance  # モデルを指定
        fields = ['ticket_id']  # シリアライズするフィールドを指定

class TicketUserBalanceResponseSerializer(serializers.ModelSerializer):
    balance = serializers.IntegerField()

    class Meta:
        model = TicketUserBalance
        fields = ['balance']
