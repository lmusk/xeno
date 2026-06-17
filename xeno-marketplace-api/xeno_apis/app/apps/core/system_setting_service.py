from django.core.exceptions import ObjectDoesNotExist

from apps.core.exceptions import XenoException
from apps.portal_api import models
from apps.portal_api.models import PointValue


class SystemSettingService:
    def __new__(cls):
        raise NotImplementedError()

    @staticmethod
    def convert_nft_withdraw_fee(nft_withdraw_fee: models.NFTWithdrawalFee):
        return {
            'value': nft_withdraw_fee.fee,
            'token_id': nft_withdraw_fee.token.id,
            'token_code': nft_withdraw_fee.token.token_code,
        }

    @staticmethod
    def convert_token_withdraw_fee(token_withdraw_fee: models.TokenWithdrawalFee):
        return {
            'value': token_withdraw_fee.value,
            'token_id': token_withdraw_fee.token.id,
            'token_code': token_withdraw_fee.token.token_code,
            'fee_type': token_withdraw_fee.fee_type,
            'network_id': token_withdraw_fee.network.chain_id,
            'additional_fixed_value': token_withdraw_fee.additional_fixed_value
        }

    @staticmethod
    def convert_system_constraints(system_constraint: models.SystemConstraint):
        return {
            'value': system_constraint.value,
            'key': system_constraint.key
        }

    @staticmethod
    def convert_company_wallets(company_wallet: models.CompanyWallet):
        return {
            'wallet_address': company_wallet.wallet_address,
            'division': company_wallet.division
        }

    @staticmethod
    def convert_token_purchase_fees(token_purchase_fee: models.TokenPurchaseFee):
        return {
            'purchase_fee': token_purchase_fee.purchase_fee,
            'token_id': token_purchase_fee.token.id
        }

    @staticmethod
    def convert_point_values(point_value: PointValue):
        return {
            'value': point_value.value,
            'token_id': point_value.token.id,
            'token_code': point_value.token.token_code
        }

    @classmethod
    def get_settings(cls):
        try:
            system_constraints = models.SystemConstraint.objects.all()

            nft_withdrawwal_fees = models.NFTWithdrawalFee.objects.filter(
                status=models.NFTWithdrawalFee.Status.ACTIVE
            )
            token_withdrawwal_fees = models.TokenWithdrawalFee.objects.filter(
                status=models.TokenWithdrawalFee.Status.ACTIVE
            )
            try:
                market_place_fee = models.MarketplaceFee.objects.get(
                    status=models.MarketplaceFee.Status.ACTIVE
                )
            except ObjectDoesNotExist:
                market_place_fee = None

            company_wallets = models.CompanyWallet.objects.filter(
                status=models.CompanyWallet.Status.ACTIVE
            )
            try:
                token_purchase_fees = models.TokenPurchaseFee.objects.filter(
                    status=models.TokenPurchaseFee.Status.ACTIVE
                )
            except ObjectDoesNotExist:
                token_purchase_fees = None

            point_values = PointValue.objects.all()

            return {
                'token_withdraw_fees': list(map(cls.convert_token_withdraw_fee, token_withdrawwal_fees)) if token_withdrawwal_fees is not None else [],
                'nft_withdraw_fees': list(map(cls.convert_nft_withdraw_fee, nft_withdrawwal_fees)) if nft_withdrawwal_fees is not None else [],
                'market_place_fees': {
                    'royalities': market_place_fee.royalities if market_place_fee is not None else None,
                    'trade_fee': market_place_fee.trade_fee if market_place_fee is not None else None
                },
                'system_constraints': list(map(cls.convert_system_constraints, system_constraints)) if system_constraints is not None else [],
                'company_wallets': list(map(cls.convert_company_wallets, company_wallets)) if company_wallets is not None else [],
                'token_purchase_fees': list(map(cls.convert_token_purchase_fees, token_purchase_fees)) if token_purchase_fees is not None else [],
                'point_values': list(map(cls.convert_point_values, point_values)) if point_values is not None else []
            }

        except Exception as e:
            print(e)
            raise XenoException(
                'Please register the initial data. (manege.py loaddata system_constraint_initial)')
