import http
import logging
from _decimal import Decimal
from typing import TypedDict, Unpack, List
from django.conf import settings
from apps.core.exceptions import *
import json
import requests

class GameRank(TypedDict):
    name: str
    max_trophy_count: int

class GameAPI:
    def __new__(cls):
        raise NotImplementedError()

    class BoxOpenCostRequest(TypedDict):
        game_user_id: int
        user_treasure_chest_id: int

    class BoxOpenCostResponse(TypedDict):
        token_id: int
        token_code: str
        price: Decimal

    @classmethod
    def use_token_for_box_open(cls, **kwargs: Unpack[BoxOpenCostRequest]) -> List[BoxOpenCostResponse]:
        return cls.__request('/v1/getUseTokenForBoxOpen', **kwargs).json()

    class BoxOpenRequest(TypedDict):
        common_user_id: str
        nft_box_id: str

    class BoxOpenResponse(TypedDict):
        nft_token_id: int
        status: int

    @classmethod
    def box_open(cls, **kwargs: Unpack[BoxOpenRequest]) -> BoxOpenResponse:
        return cls.__request('/v1/commonBoxOpen', **kwargs).json()

    class GameBoxOpenRequest(TypedDict):
        game_user_id: int
        user_treasure_chest_id: int

    @classmethod
    def game_box_open(cls, **kwargs: Unpack[GameBoxOpenRequest]) -> BoxOpenResponse:
        return cls.__request('/v1/gameBoxOpen', **kwargs).json()

    @classmethod
    def __json_dumps(cls, **kwargs):
        return json.dumps({**kwargs})

    @classmethod
    def __request(cls, path: str, **kwargs):
        if kwargs:
            response = requests.post(
                f'{settings.GAME_API_URI_PREFIX}{path}',
                data=cls.__json_dumps(**kwargs),
                headers={'content-type': 'application/json'})
        else:
            response = requests.post(
                f'{settings.GAME_API_URI_PREFIX}{path}',
                headers={'content-type': 'application/json'})

        if not response.ok:
            raise XenoException(response.content.decode())

        return response

    class PurchaseNftRequest(TypedDict):
        game_user_id: int
        campaign_id: int
        campaign_setting_id: int

    class PurchaseNftResponse(TypedDict):
        nft_type: int
        reference_id: int
        status: int

    # nft付与（https://docs.google.com/spreadsheets/d/13COaBnv32xzisy-OF8MuI558FxKRIlz06bc8tGSn1U0/edit#gid=2062654365）
    @classmethod
    def purchase_nft(cls, **kwargs: Unpack[PurchaseNftRequest]) -> PurchaseNftResponse:
        return cls.__request('/v1/PurchaseNft', **kwargs).json()

    class PurchaseNftBoxResponse(TypedDict):
        user_treasure_chest_id: int
        status: int

    # nftBOX付与（https://docs.google.com/spreadsheets/d/13COaBnv32xzisy-OF8MuI558FxKRIlz06bc8tGSn1U0/edit#gid=1561922664）
    @classmethod
    def purchase_nft_box(cls, **kwargs: Unpack[PurchaseNftRequest]) -> PurchaseNftBoxResponse:
        return cls.__request('/v1/PurchaseNftBox', **kwargs).json()


    class GameRankingResponse(TypedDict):
        status: int
        ranking_list: List[GameRank]

    # トロフィーランキング（https://docs.google.com/spreadsheets/d/13COaBnv32xzisy-OF8MuI558FxKRIlz06bc8tGSn1U0/edit#gid=1740989158）
    @classmethod
    def game_ranking(cls) -> GameRankingResponse:
        return cls.__get_request('/v1/Ranking').json()

    @classmethod
    def __get_request(cls, path: str, **kwargs):
        if kwargs:
            response = requests.get(
                f'{settings.GAME_API_URI_PREFIX}{path}',
                data=cls.__json_dumps(**kwargs),
                headers={'content-type': 'application/json'})
        else:
            response = requests.get(
                f'{settings.GAME_API_URI_PREFIX}{path}',
                headers={'content-type': 'application/json'})

        if not response.ok:
            raise XenoException(response.content.decode())

        return response