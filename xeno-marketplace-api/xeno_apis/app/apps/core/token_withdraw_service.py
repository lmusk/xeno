from datetime import datetime

from django.core.exceptions import ObjectDoesNotExist
from django.db import transaction
from apps.core import UserBalanceService
from apps.portal_api import models
from apps.portal_api.models import Token, Cashflow, TokenWithdrawal, TokenWithdrawalNetwork, Network, CompanyWallet, \
    UserBalance, NFTSellersPaymentNetwork, NFTSellerPayment
from decimal import Decimal


class TokenWithdrawlsService:
    def __new__(cls):
        raise NotImplementedError()

    class UpdateStatus:
        token_type: str
        amount: Decimal
        wallet_address_from: str
        wallet_address_to: str
        division: str
        network_id: str
        tx_hash: str
        mined_at: datetime
        confirmed_at: datetime
        gas_fee: Decimal

    @classmethod
    def update_status(cls, data: UpdateStatus):
        try:
            user = models.User.objects.get(
                wallet_address=data['wallet_address_to']
            )
        except ObjectDoesNotExist:
            print("User is not exist.")
            return None

        if int(str(data['token_type'])) == 2:
            try:
                company_wallet = CompanyWallet.objects.get(
                    wallet_address=data['wallet_address_from'],
                    division=CompanyWallet.Division.NFT_SELLER_PAYMENT,
                    status=CompanyWallet.Status.ACTIVE
                )
            except ObjectDoesNotExist:
                print("company_wallet invalid.")
                return None

            with transaction.atomic():

                nft_sellers_payment_network = NFTSellersPaymentNetwork.objects.get(
                    tx_hash=data['tx_hash'],
                    network=Network.objects.get(chain_id=data['network_id'])
                )

                nft_sellers_payment_network.updated_at = datetime.fromtimestamp(data['confirmed_at'] / 1000.0)

                nft_sellers_payment_network.transaction_fee = data['gas_fee']

                nft_sellers_payment_network.save()

                nft_seller_payment = nft_sellers_payment_network.nft_seller_payment
                if nft_seller_payment.payment_status != NFTSellerPayment.Status.SUCCESS:
                    nft_seller_payment.payment_status = NFTSellerPayment.Status.SUCCESS
                    nft_seller_payment.save(update_fields=['payment_status'])
                else:
                    print("Transaction handled.")

        elif int(str(data['token_type'])) == 0 or int(str(data['token_type'])) == 1:
            try:
                company_wallet = CompanyWallet.objects.get(
                    wallet_address=data['wallet_address_from'],
                    division=CompanyWallet.Division.TOKEN_WITHDRAW,
                    status=CompanyWallet.Status.ACTIVE
                )
            except ObjectDoesNotExist:
                print("company_wallet invalid.")
                return None

            with transaction.atomic():

                token_withdrawal_network = TokenWithdrawalNetwork.objects.get(
                    tx_hash=data['tx_hash'],
                    network=Network.objects.get(chain_id=data['network_id'])
                )

                token_withdrawal_network.updated_at = datetime.fromtimestamp(data['confirmed_at']/1000.0)

                token_withdrawal_network.transaction_fee = data['gas_fee']

                token_withdrawal_network.save()

                token_withdrawal = token_withdrawal_network.token_withdrawal
                if token_withdrawal.withdraw_status != TokenWithdrawal.Status.SUCCESS:
                    token_withdrawal.withdraw_status = TokenWithdrawal.Status.SUCCESS
                    token_withdrawal.save(update_fields=['withdraw_status'])
                else:
                    print("Transaction handled.")
