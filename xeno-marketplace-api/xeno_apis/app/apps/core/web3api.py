
from decimal import Decimal
from typing import TypedDict, Unpack, NamedTuple
from django.conf import settings
from apps.core import constant
from apps.core.exceptions import *
from apps.portal_api.models import *
import json
import requests
import base64


class TokenWithdrawResult(NamedTuple):
    network_id: int
    tx_hash: str
    token_id: int | None
    from_address: str
    to_address: str
    amount: Decimal

class BlockchainStatusResult(NamedTuple):
    status: NFTSellersPaymentNetwork.Status


class NFTWithdrawResult(NamedTuple):
    network_id: int
    tx_hash: str
    nft_token_id: int
    from_address: str
    to_address: str


class MintResult(NamedTuple):
    nft_token_id: int
    tx_hash: str


class Web3API:
    def __new__(cls):
        raise NotImplementedError()

    class Token:
        GXE = 0
        UXE = 1
        USDT = 2

    @classmethod
    def get_next_nft_token_id(cls, network_chain_id: int) -> int:
        json = cls.__request(
            '/nft/nextTokenId', network_id=str(network_chain_id))
        return json['nextId']

    @classmethod
    def mint(cls, *, network_chain_id: int, nft_token_id: int, meta_uri: str):
        data = cls.__request('/nft/mint',
                             network_id=str(network_chain_id),
                             token_id=nft_token_id,
                             meta_uri=meta_uri)
        return MintResult(nft_token_id=data['tokenId'], tx_hash=data['txHash'])

    @classmethod
    def nft_withdraw(cls, *, to: str, network_chain_id: int, nft_token_id: int):
        data = cls.__request('/nft/withdraw',
                             to=to,
                             network_id=str(network_chain_id),
                             token_id=nft_token_id)
        return NFTWithdrawResult(
            network_id=data['networkId'],
            tx_hash=data['txHash'],
            from_address=data['from'],
            to_address=data['to'],
            nft_token_id=data['tokenId'])

    @classmethod
    def nft_store_arweave(cls, image_uri: str):
        image_response = requests.get(image_uri)
        if not image_response.ok:
            raise XenoException(image_response.content.decode())

        content_type = image_response.headers.get('Content-Type')

        data = base64.b64encode(image_response.content).decode()
        json = cls.__request(
            '/nft/store', data=data, content_type=content_type)

        return json['url']

    class TokenWithdrawType(TypedDict):
        to: str
        network_id: int
        token_type: int
        amount: Decimal
        withdrawal_type: int

    @classmethod
    def token_withdraw(cls, **kwargs: Unpack[TokenWithdrawType]):
        # token_id = 0:GXE(governance token), 1:XUE(utility token), 2:USDT
        data = cls.__request('/token/withdraw', **kwargs)

        if data['tokenType'] == '0':
            token_id = constant.TokenType.GXE.value
        elif data['tokenType'] == '1':
            token_id = constant.TokenType.UXE.value
        elif data['tokenType'] == '2':
            token_id = constant.TokenType.USDT.value
        else:
            raise XenoException(f'Unknow tokenType ({data["tokenType"]})')

        return TokenWithdrawResult(
            network_id=data['networkId'],
            tx_hash=data['txHash'],
            token_id=token_id,
            from_address=data['from'],
            to_address=data['to'],
            amount=Decimal(str(data['amount'])))

    class TokenWithdrawType(TypedDict):
        network_id: int
        tx_hash: str

    @classmethod
    def get_transaction_status(cls, **kwargs: Unpack[TokenWithdrawType]):
        try:
            data = cls.__request(
                '/transaction/getBlockchainTxStatus', **kwargs)
        except Exception as e:
            # エクセプションをログに記録するか、必要なアクションを行います。
            raise XenoException(f'API request failed: {e}')

        if 'status' not in data:
            raise XenoException('The API response does not contain "status"')

        if data['status'] not in NFTSellersPaymentNetwork.Status:
            raise XenoException('Status check error')

        return BlockchainStatusResult(
            status=data['status']
        )

    @classmethod
    def __json_dumps(cls, **kwargs):
        return json.dumps({**{'api_key': settings.WEB3_API_KEY}, **kwargs})

    @classmethod
    def __request(cls, path: str, **kwargs):
        json_text = cls.__json_dumps(**kwargs)
        print(
            f"curl -X POST '{settings.WEB3_URL}{path}' --header 'Content-Type: application/json' --data '{json_text}'")

        response = requests.post(
            f'{settings.WEB3_URL}{path}',
            data=json_text,
            headers={'content-type': 'application/json'})

        if not response.ok:
            raise XenoException(response.content.decode())

        return response.json()
