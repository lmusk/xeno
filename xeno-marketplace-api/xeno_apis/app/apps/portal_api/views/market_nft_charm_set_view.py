from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.portal_api.models import XenoMaster_CharmSetM
from apps.portal_api.serializers import MarketNFTCharmSetSerializer


class MarketNFTCharmSetAPIView(APIView):

    def get(self, request: Request):
        query_set = XenoMaster_CharmSetM.objects.filter(delete_flg=False)

        serializer = MarketNFTCharmSetSerializer(instance=query_set, many=True)

        return Response(data=serializer.data, status=status.HTTP_200_OK)
