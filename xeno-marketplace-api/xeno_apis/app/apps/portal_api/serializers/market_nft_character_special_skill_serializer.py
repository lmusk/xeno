from rest_framework import serializers
from apps.portal_api.models import XenoMaster_SkillCardVariationM


class MarketNFTCharacterSpecialSkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = XenoMaster_SkillCardVariationM
        fields = ['bind_skill_card_Id', 'name_en', 'name_jp', 'unit_class']

    unit_class = serializers.IntegerField(source='skill_card.unit_class')
