from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework import status

from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers.esw_ticket_user_balance_serializer import ESWTicketUserBalanceResponseSerializer, ESWTicketUserBalanceRequestSerializer
from apps.core.esw_ticket_service import ESWTicketService


class ESWUserTicketBalanceAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):

        serializer = ESWTicketUserBalanceRequestSerializer(
            data=request.query_params)
        serializer.is_valid(raise_exception=True)

        ticket_user_balance = ESWTicketService.get(
            esw_ticket_id=serializer.validated_data['esw_ticket_id'], user=request.user)

        if ticket_user_balance is not None:
            serializer = ESWTicketUserBalanceResponseSerializer(
                ticket_user_balance)
            return Response(data=serializer.data, status=status.HTTP_200_OK)
        else:
            return Response(data={'balance': 0}, status=status.HTTP_200_OK)

