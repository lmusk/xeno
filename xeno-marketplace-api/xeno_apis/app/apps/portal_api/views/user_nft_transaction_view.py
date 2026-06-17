from rest_framework import generics
from rest_framework.response import Response

from apps.core import NFTService
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import UserNFTTransactionSerializer, UserSerializer


class UserNFTTransactionAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]
    serializer_class = UserNFTTransactionSerializer

    def get_queryset(self):
        return NFTService.transactions_queryset(user=self.request.user, **self.request.query_params)

    def list(self, request, *args, **kwargs):
        user_id = UserSerializer(instance=self.request.user).data['id']
        queryset = self.filter_queryset(self.get_queryset())

        page = self.paginate_queryset(queryset)
        if page is not None:
            for data in page:
                data['amount'] = data['qs_amount']
                data['tx_hash'] = data['qs_tx_hash']
                data['token'] = data['qs_token']
                if data['type'] == 'DEPOSIT':
                    data['deposit_id'] = data['id']
                    data['nft_token_id'] = data['qs_nft_token_id']
                    del data['route']
                    del data['amount']
                    del data['token']
                elif data['type'] == 'WITHDRAW':
                    data['withdraw_id'] = data['id']
                    data['nft_token_id'] = data['qs_nft_token_id']
                    del data['route']
                    del data['amount']
                    del data['token']
                elif data['type'] == 'TRADE':
                    data['type'] = 'SELL' if data['seller_id'] == user_id else 'BUY'
                    data['trade_id'] = data['id']
                    del data['route']
                    del data['tx_hash']
                    del data['chain_id']
                    del data['token']
                else:
                    data['sale_id'] = data['id']
                    if data['route'] != 'CRYPTO':
                        del data['tx_hash']
                        del data['chain_id']

            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)
