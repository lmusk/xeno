from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.portal_api.models import XenoMaster_PassiveM, XenoMaster_PassiveGroupM
from apps.portal_api.serializers import MarketNFTCharacterPassiveSkillSerializer


class MarketNFTCharacterPassiveSkillAPIView(APIView):

    def get(self, request: Request):
        passive_ids = XenoMaster_PassiveGroupM.objects.filter(delete_flg=False).values('passive_id').distinct()
        passives = XenoMaster_PassiveM.objects.filter(delete_flg=False, passive_id__in=passive_ids)

        serializer = MarketNFTCharacterPassiveSkillSerializer(instance=passives, many=True)

        return Response(data=serializer.data, status=status.HTTP_200_OK)
