from typing import List, Dict, Union, Optional
from django.db.models import QuerySet
from apps.core import *
from apps.core.exceptions import *
from apps.portal_api.models import *
from decimal import *
from django.db.models import Min


class NftListingService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get_floor_price(cls) -> Optional[QuerySet]:
        '''フロア価格の取得'''
        default_data = [
            {'nft_type': 1, 'floor_price': 0},
            {'nft_type': 2, 'floor_price': 0},
            {'nft_type': 3, 'floor_price': 0},
            {'nft_type': 4, 'floor_price': 0},
        ]

        # データベースからの取得結果
        floor_price = NFTListing.objects.values(
            'nft__nft_type').annotate(Min('selling_price'))

        # データベースからデータが取得できた場合、デフォルト値を更新
        if floor_price.exists():
            for item in floor_price:
                for default_item in default_data:
                    if item['nft__nft_type'] == default_item['nft_type']:
                        default_item['floor_price'] = item['selling_price__min']
        return default_data
