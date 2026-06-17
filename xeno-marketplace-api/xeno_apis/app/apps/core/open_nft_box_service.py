from django.db import transaction

from apps.core import GameAPI, UserService
from apps.core.exceptions import UserNFTOpenBoxException
from apps.portal_api.models import OpenBoxHistory


class OpenNFTBoxService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get_cost(cls, **kwargs):
        try:
            return GameAPI.use_token_for_box_open(**kwargs)
        except Exception as e:
            raise UserNFTOpenBoxException(e)

    @classmethod
    def open_box(cls, **kwargs):
        with transaction.atomic():
            try:
                user = kwargs.get('user') or UserService.get(**kwargs)
                nft_box = kwargs.get('nft_box')
                box_open_response = GameAPI.box_open(common_user_id=user.id.hex, nft_box_id=nft_box.id)
                print("GameAPI::", box_open_response)
                if box_open_response['status'] == 0:
                    open_box_history = OpenBoxHistory()
                    open_box_history.nft = nft_box
                    open_box_history.nft_token_id = box_open_response['nftTokenId']
                    open_box_history.save()
                    return box_open_response['nftTokenId']
                else:
                    raise UserNFTOpenBoxException("GameAPI:: Openbox fail")

            except Exception as e:
                raise UserNFTOpenBoxException()

    @classmethod
    def game_open_box(cls, **kwargs):
        with transaction.atomic():
            try:
                box_open_response = GameAPI.game_box_open(game_user_id=kwargs.get('game_user_id'),
                                                          user_treasure_chest_id=kwargs.get(
                                                              'user_treasure_chest_id'))
                print("GameAPI::", box_open_response)
                if box_open_response['status'] == 0:
                    return box_open_response['nftTokenId']
                else:
                    raise UserNFTOpenBoxException("GameAPI:: Openbox fail")

            except Exception as e:
                raise UserNFTOpenBoxException()
