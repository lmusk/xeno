from apps.core import NFTService
from apps.portal_api.serializers import NFTSerializer
from apps.core.authentication import JWTAuthentication
from rest_framework import generics
from rest_framework.request import Request


class UserNFTAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]
    serializer_class = NFTSerializer

    def get_queryset(self):
        return NFTService.list_queryset(**self.request.query_params, user=self.request.user)


class UserMargedNFTAPIView(generics.ListAPIView):
    authentication_classes = [JWTAuthentication]

    def list(self, request: Request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset(**kwargs))
        page = self.paginate_queryset(queryset)
        return self.get_paginated_response(page)

    def get_queryset(self):
        nft_type_id = self.request.query_params.get('nft_type_id')

        return NFTService.merged_nft_list(
            user=self.request.user, nft_type_id=nft_type_id)
