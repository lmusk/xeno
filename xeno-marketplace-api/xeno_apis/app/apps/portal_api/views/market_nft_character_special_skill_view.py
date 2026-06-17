from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.portal_api.models import XenoMaster_SkillCardM, XenoMaster_SkillCardVariationM
from apps.portal_api.serializers import MarketNFTCharacterSpecialSkillSerializer


class MarketNFTCharacterSpecialSkillAPIView(APIView):

    def get(self, request: Request):
        skill_card_variations = XenoMaster_SkillCardVariationM.objects.filter(
            VariationType=0,
            delete_flg=False,
            skill_card__rarity=100,
            skill_card__release_flg=1,
            skill_card__delete_flg=False)

        data = MarketNFTCharacterSpecialSkillSerializer(
            instance=skill_card_variations, many=True).data

        return Response(data, status.HTTP_200_OK)
