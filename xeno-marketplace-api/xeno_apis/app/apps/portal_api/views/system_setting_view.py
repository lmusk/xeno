from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.request import Request

from apps.core.authentication import JWTAuthentication
from apps.core.system_setting_service import SystemSettingService


class SystemSettingAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        return Response(data=SystemSettingService.get_settings(), status=status.HTTP_200_OK)
