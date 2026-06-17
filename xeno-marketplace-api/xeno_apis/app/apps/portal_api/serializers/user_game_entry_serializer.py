from rest_framework import serializers

from apps.portal_api.models import GameEntryRequest


class UserGameEntrySerializer(serializers.Serializer):
    platform = serializers.ChoiceField(choices=GameEntryRequest.Platform.choices)
    email = serializers.EmailField()
