from rest_framework import serializers


class UserTokenWithdrawSerializer(serializers.Serializer):
    network_id = serializers.IntegerField()
    token_id = serializers.IntegerField()
    point_amount = serializers.DecimalField(decimal_places=20, max_digits=50)
    token_amount = serializers.DecimalField(decimal_places=20, max_digits=50)
