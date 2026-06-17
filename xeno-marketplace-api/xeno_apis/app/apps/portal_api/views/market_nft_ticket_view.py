from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers.ticket_user_balance_serializer import TicketUserBalanceResponseSerializer, TicketUserBalanceRequestSerializer
from apps.portal_api.serializers.ticket_use_serializer import TicketUseRequestSerializer
from apps.core.ticket_service import TicketService


class MarketNftTicketBalanceAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):

        serializer = TicketUserBalanceRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)

        ticket_user_balance = TicketService.get(
            ticket_id=serializer.validated_data['ticket_id'], user=request.user)

        if ticket_user_balance is not None:
            serializer = TicketUserBalanceResponseSerializer(
                ticket_user_balance)
            return Response(data=serializer.data, status=status.HTTP_200_OK)
        else:
            return Response(data={'balance': 0}, status=status.HTTP_200_OK)


class MarketNftTicketUseAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):

        serializer = TicketUseRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft = TicketService.use_ticket(
            ticket_id=serializer.validated_data['ticket_id'], nft_sale_package_id=serializer.validated_data['nft_sale_package_id'], user=request.user)

        return Response(data=nft, status=status.HTTP_200_OK)
