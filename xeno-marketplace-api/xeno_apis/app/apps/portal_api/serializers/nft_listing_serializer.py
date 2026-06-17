from rest_framework import serializers

class FloorPricePerTypeSerializer(serializers.Serializer):
    nft_type = serializers.IntegerField()
    floor_price = serializers.DecimalField(max_digits=50, decimal_places=2)
