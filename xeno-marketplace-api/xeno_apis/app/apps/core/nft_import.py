from datetime import datetime

import pytz
from django.db import transaction

from apps.core import constant
from apps.portal_api.models import Token, CompanyWallet
from apps.portal_api import models
from django.core.exceptions import ObjectDoesNotExist
from decimal import Decimal
from apps.portal_api.models import NFT, Network, NFTDepositNetwork, NFTDeposit


class NFTImportService:
    def __new__(cls):
        raise NotImplementedError()

    class UpdateStatus:
        token_id: int
        wallet_address_from: str
        wallet_address_to: str
        network_id: str
        tx_hash: str
        mined_at: datetime
        created_at: datetime
        status: NFTDeposit.Status
        gas_fee: Decimal

    @classmethod
    def update_status(cls, data: UpdateStatus):

        with transaction.atomic():
            try:
                user = models.User.objects.get(
                    wallet_address=data['wallet_address_from']
                )
            except ObjectDoesNotExist:
                print("User is not exist.")
                return None

            try:
                nft = NFT.objects.get(nft_token_id=data['token_id'])
            except ObjectDoesNotExist:
                print("NFT is not exist.")
                return None
            old_nft_deposit_status = None

            try:
                company_wallet = CompanyWallet.objects.get(
                    wallet_address=data['wallet_address_to'],
                    division=CompanyWallet.Division.NFT_DEPOSIT,
                    status=CompanyWallet.Status.ACTIVE
                )
            except ObjectDoesNotExist:
                print("company_wallet invalid.")
                return None

            try:
                nft_deposit_network = NFTDepositNetwork.objects.get(
                    tx_hash=data['tx_hash'],
                    network=Network.objects.get(chain_id=data['network_id'])
                )
                nft_deposit_network.updated_at = datetime.fromtimestamp(data['created_at']/1000.0)
                nft_deposit_network.transaction_fee = data['gas_fee']

                nft_deposit = nft_deposit_network.nft_deposit
                old_nft_deposit_status = nft_deposit.deposit_status
                if nft_deposit.deposit_status != NFTDeposit.Status.SUCCESS:
                    nft_deposit.deposit_status = data['status']
                    nft_deposit.updated_at = datetime.fromtimestamp(data['created_at']/1000.0)
            except ObjectDoesNotExist:
                nft_deposit = NFTDeposit()
                nft_deposit.user = user
                nft_deposit.nft_token_id = data['token_id']
                nft_deposit.deposit_status = data['status']

                nft_deposit_network = NFTDepositNetwork()
                nft_deposit_network.nft_deposit = nft_deposit
                nft_deposit_network.network = Network.objects.get(chain_id=data['network_id'])
                nft_deposit_network.from_address = data['wallet_address_from']
                nft_deposit_network.to_address = data['wallet_address_to']
                nft_deposit_network.tx_hash = data['tx_hash']
                nft_deposit_network.mined_at = datetime.fromtimestamp(int(data['mined_at']), tz=pytz.UTC)
                nft_deposit_network.transaction_fee = data['gas_fee']
                nft_deposit_network.fee_token = Token.objects.get(token_code=constant.TokenType.BUSD.name)

            nft_deposit.save()
            nft_deposit_network.save()

            if (old_nft_deposit_status is None or old_nft_deposit_status != NFTDeposit.Status.SUCCESS) \
                    and nft_deposit.deposit_status == NFTDeposit.Status.SUCCESS:
                nft.status = NFT.Status.IMPORTING
                nft.owner = user
                nft.updated_at = datetime.now()
                nft.save()
                # missing nft_histories table.
            else:
                print(f'nft_deposit.deposit_status {nft_deposit.deposit_status}')


