from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core.gameapi import GameAPI


class GameRankingAPIView(APIView):

    def get(self, request: Request):

        return Response(data=GameAPI.game_ranking(), status=status.HTTP_200_OK)
