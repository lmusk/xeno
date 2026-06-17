from rest_framework.views import APIView
from apps.portal_api.models import NFTType
from apps.portal_api.serializers import NFTTypeSerializer
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication


class NFTTypesAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        serializer = NFTTypeSerializer(instance=NFTType.objects.order_by('id'), many=True)
        return Response(data=serializer.data, status=status.HTTP_200_OK)
