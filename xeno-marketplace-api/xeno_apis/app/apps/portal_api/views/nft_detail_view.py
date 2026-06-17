from rest_framework.views import APIView
from apps.portal_api.serializers import NFTDetailResponseSerializer
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.core import NFTService


class NFTDetailAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request, pk):
        data = NFTService.get_datail_dict(id=pk)
        serializer = NFTDetailResponseSerializer(data=data)
        serializer.is_valid(raise_exception=True)
        return Response(data=serializer.data, status=status.HTTP_200_OK)
