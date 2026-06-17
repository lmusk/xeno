from datetime import datetime

from django.core.exceptions import ObjectDoesNotExist
from django.db import transaction
from decimal import Decimal
from apps.portal_api.models import NFT, \
    NFTWithdrawal, NFTWithdrawalNetwork, Network


class NFTExportService:
    def __new__(cls):
        raise NotImplementedError()

    class UpdateStatus:
        token_id: int
        wallet_address_to: str
        network_id: str
        tx_hash: str
        confirmed_at: datetime
        gas_fee: Decimal

    @classmethod
    def update_status(cls, data: UpdateStatus):
        with transaction.atomic():

            try:
                nft = NFT.objects.get(nft_token_id=data['token_id'])
            except ObjectDoesNotExist:
                print("NFT is not exist.")
                return None

            nft_withdrawal_network = NFTWithdrawalNetwork.objects.get(
                tx_hash=data['tx_hash'],
                network=Network.objects.get(chain_id=data['network_id'])
            )
            nft_withdrawal_network.transaction_fee = data['gas_fee']

            nft_withdrawal = nft_withdrawal_network.nft_withdrawal
            nft_withdrawal.withdraw_status = NFTWithdrawal.Status.SUCCESS
            nft_withdrawal.updated_at = datetime.fromtimestamp(data['confirmed_at']/1000.0)

            nft_withdrawal.save()
            nft_withdrawal_network.save()

            if nft_withdrawal.withdraw_status == NFTWithdrawal.Status.SUCCESS:
                nft.status = NFT.Status.WITHDRAWED
                nft.updated_at = datetime.now()
                nft.save()
                # missing nft_histories table.
            else:
                print(data['wallet_address_to'])
