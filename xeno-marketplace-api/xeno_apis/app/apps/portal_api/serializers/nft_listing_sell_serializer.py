from rest_framework import serializers


class NFTListingSellSerializer(serializers.Serializer):
    selling_price = serializers.DecimalField(decimal_places=20, max_digits=50)


class NFTListingSellUpdateSerializer(serializers.Serializer):
    selling_price = serializers.DecimalField(decimal_places=20, max_digits=50)
