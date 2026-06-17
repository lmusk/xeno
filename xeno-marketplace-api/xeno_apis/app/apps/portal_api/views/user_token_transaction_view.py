from apps.core import TokenService
from rest_framework.response import Response
from rest_framework import generics
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import UserTokenTransactionResponseSerializer


class UserTokenTransactionAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]
    serializer_class = UserTokenTransactionResponseSerializer

    def get_queryset(self):
        return TokenService.transactions_queryset(user=self.request.user, **self.request.query_params)

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        for data in page:
            if data['division'] == 'EARN':
                data['deposit_id'] = data.pop('id')
                del data['withdraw_fee']
                del data['tx_hash']
                del data['chain_id']
                del data['jpy_amount']
                del data['convert_rate']
                del data['token_amount']
                del data['token_symbol']
            elif data['division'] == 'USED':
                data['withdraw_id'] = data.pop('id')
                del data['withdraw_fee']
                del data['tx_hash']
                del data['chain_id']
                del data['jpy_amount']
                del data['convert_rate']
                del data['token_amount']
                del data['token_symbol']
            elif data['division'] == 'PURCHASE':
                data['withdraw_id'] = data.pop('id')
                data['payment_method'] = data['token_payment_method']
                del data['withdraw_fee']
            else:
                data['withdraw_id'] = data.pop('id')

        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)
