from django.forms.models import model_to_dict
from apps.core import MarketService
from apps.core.xeno_nft_service import *
from apps.portal_api.models import NFTType
from apps.portal_api.serializers import MarketNFTSerializer
from rest_framework import generics
from rest_framework.request import Request


class MarketNFTListAPIView(generics.ListAPIView):
    # 認証不要API
    serializer_class = MarketNFTSerializer

    def list(self, request: Request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset(**kwargs))
        page = self.paginate_queryset(queryset)

        data = []
        for p in page:
            nft = p.nft
            item = model_to_dict(p)

            item['nft'] = nft
            item['details'] = {
                'character': get_character(nft.reference_id) if nft.nft_type.code == NFTType.Code.XENO else None,
                'weapon': get_weapon(nft.reference_id) if nft.nft_type.code == NFTType.Code.WEAPON else None,
                'charm': get_charm(nft.reference_id) if nft.nft_type.code == NFTType.Code.CHARM else None,
                'art': get_nft_art(nft.reference_id) if nft.nft_type.code == NFTType.Code.NFT_ART else None,
            }

            data.append(item)

        serializer = self.get_serializer(data, many=True)
        return self.get_paginated_response(serializer.data)

    def get_queryset(self, **kwargs):
        return MarketService.list_queryset(**self.request.query_params, **kwargs)


class MarketNFTCharacterListAPIView(MarketNFTListAPIView):
    def list(self, request: Request, *args, **kwargs):
        return super().list(request, *args, **kwargs, nft_type_id=1)


class MarketNFTWeaponListAPIView(MarketNFTListAPIView):
    def list(self, request: Request, *args, **kwargs):
        return super().list(request, *args, **kwargs, nft_type_id=2)


class MarketNFTCharmListAPIView(MarketNFTListAPIView):
    def list(self, request: Request, *args, **kwargs):
        return super().list(request, *args, **kwargs, nft_type_id=3)


class MarketNFTArtListAPIView(MarketNFTListAPIView):
    def list(self, request: Request, *args, **kwargs):
        return super().list(request, *args, **kwargs, nft_type_id=4)
