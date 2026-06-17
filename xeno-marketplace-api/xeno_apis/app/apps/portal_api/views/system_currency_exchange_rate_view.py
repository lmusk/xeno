from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core import CurrencyExchangeRateService
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import CurrencyExchangeRateSerializer, CurrencyExchangeRateResponseSerializer


class SystemCurrencyExchangeRateAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        serializer = CurrencyExchangeRateSerializer(data=request.query_params)
        serializer.is_valid(raise_exception=True)

        exchange_rate = CurrencyExchangeRateService.get(**serializer.data)

        response_serializer = CurrencyExchangeRateResponseSerializer(instance=exchange_rate)
        return Response(data=response_serializer.data, status=status.HTTP_200_OK)

    def post(self, request: Request):
        exchange_rate = CurrencyExchangeRateService.create(**request.data)

        response_serializer = CurrencyExchangeRateResponseSerializer(instance=exchange_rate)

        return Response(data=response_serializer.data, status=status.HTTP_201_CREATED)
