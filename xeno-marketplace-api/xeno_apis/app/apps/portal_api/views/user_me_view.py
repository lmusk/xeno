from rest_framework.views import APIView
from apps.portal_api.serializers import UserSerializer
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserSerializer, UserMeSerializer
from apps.core.authentication import JWTAuthentication
from django.contrib.auth.hashers import make_password
from django.conf import settings


class UserMeAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        serializer = UserSerializer(instance=request.user)
        return Response(data=serializer.data, status=status.HTTP_200_OK)

    # def put(self, request: Request):
    #     data = request.data.copy()

    #     if 'password' in data.keys():
    #         data['password'] = make_password(data['password'])

    #     serializer = UserMeSerializer(
    #         instance=request.user,
    #         data=data,
    #         partial=True
    #     )
    #     serializer.is_valid(raise_exception=True)
    #     serializer.save()

    #     return Response(data=serializer.data, status=status.HTTP_200_OK)
