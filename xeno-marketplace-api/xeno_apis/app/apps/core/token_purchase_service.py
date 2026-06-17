import decimal
from datetime import timedelta, date, datetime

import pytz
from django.db import transaction
from decimal import Decimal
from django.core.exceptions import ObjectDoesNotExist

from apps.portal_api.models import Token, Cashflow, Network, TokenPurchaseNetwork, \
    TokenPurchase, CompanyWallet, UserTokenExpiration, UserBalance, User, CurrencyExchangeRate, PointValue
from apps.core import UserBalanceService, constant


class TokenPurchaseService:
    def __new__(cls):
        raise NotImplementedError()

    class UpdateStatus:
        symbol: str
        amount: Decimal
        wallet_address_from: str
        wallet_address_to: str
        network_id: str
        tx_hash: str
        mined_at: datetime
        status: TokenPurchase.Status
        gas_fee: Decimal
        created_at: datetime

    @classmethod
    def round_down(cls, value, decimals):
        with decimal.localcontext() as ctx:
            d = decimal.Decimal(value)
            ctx.rounding = decimal.ROUND_DOWN
            return round(d, decimals)

    @classmethod
    def amount_coin(cls, symbol: str, amount: Decimal, mined_at: datetime):
        symbol_query = 'GXEUSD' if symbol == 'GXE' else 'UXEUSD'

        currency_exchange_rate = CurrencyExchangeRate.objects \
            .filter(rate_timestamp__lte=mined_at,
                    symbol=symbol_query) \
            .order_by('-rate_timestamp') \
            .first()

        point_value = PointValue.objects.get(token=Token.objects.get(token_code=symbol))
        # print(f'mined_at: {mined_at} symbol: {symbol} amount: {amount} currency_exchange_rate:{currency_exchange_rate.rate} point_value:{point_value.value}')
        # result = cls.round_down(amount * currency_exchange_rate.rate / point_value.value, 2)
        # print(f'amount:{result}')
        return {
            "amount": cls.round_down(amount * currency_exchange_rate.rate / point_value.value, 2),
            "convert_rate": currency_exchange_rate.rate
        }

    @classmethod
    def update_status(cls, data: UpdateStatus) -> UserBalance:
        return cls.token_purchase(data)

    @classmethod
    def token_purchase(cls, data: UpdateStatus) -> UserBalance:
        with transaction.atomic():
            try:
                user = User.objects.get(
                    wallet_address=data['wallet_address_from']
                )
            except ObjectDoesNotExist:
                print("User is not exist.")
                return None

            devision_temp = {
                "GXE": CompanyWallet.Division.GCOIN_PURCHASE,
                "UXE": CompanyWallet.Division.UCOIN_PURCHASE,
                "BUSD": CompanyWallet.Division.POINT_PURCHASE,
                "USDT": CompanyWallet.Division.POINT_PURCHASE
            }
            try:
                company_wallet = CompanyWallet.objects.get(
                    wallet_address=data['wallet_address_to'],
                    division=devision_temp[data['symbol']],
                    status=CompanyWallet.Status.ACTIVE
                )
            except ObjectDoesNotExist:
                print("company_wallet invalid.")
                return None
            amount_coin = {"amount": Decimal(str(data['amount'])), "convert_rate": None}

            if company_wallet.division == CompanyWallet.Division.GCOIN_PURCHASE \
                    or company_wallet.division == CompanyWallet.Division.UCOIN_PURCHASE:
                if data['symbol'] != Token.Code.GXE and data['symbol'] != Token.Code.UXE:
                    print("TOKEN_DEPOSIT has Token invalid.")
                    return None
                token = Token.objects.get(token_code=data['symbol'])
                amount_coin = cls.amount_coin(data['symbol'],
                                              Decimal(str(data['amount'])),
                                              datetime.fromtimestamp(int(data['mined_at']), tz=pytz.UTC))

            elif company_wallet.division == CompanyWallet.Division.POINT_PURCHASE:
                if data['symbol'] != Token.Code.BUSD and data['symbol'] != Token.Code.USDT:
                    print("TOKEN_PURCHASE has Token invalid.")
                    return None
                token = Token.objects.get(token_code=constant.TokenType.EPOp.name)

            else:
                print("company_wallet invalid.")
                return None

            old_purchase_status = None

            try:
                token_purchase_network = TokenPurchaseNetwork.objects.get(
                    tx_hash=data['tx_hash'],
                    network=Network.objects.get(chain_id=data['network_id'])
                )
                token_purchase_network.updated_at = datetime.fromtimestamp(data['created_at'] / 1000.0)
                token_purchase_network.transaction_fee = data['gas_fee']

                token_purchase = token_purchase_network.token_purchase
                old_purchase_status = token_purchase.purchase_status
                if token_purchase.purchase_status != TokenPurchase.Status.SUCCESS:
                    token_purchase.purchase_status = data['status']
                    token_purchase.updated_at = datetime.fromtimestamp(data['created_at'] / 1000.0)

            except ObjectDoesNotExist:
                token_purchase = TokenPurchase()
                token_purchase.user = user
                token_purchase.token = token
                token_purchase.amount = amount_coin["amount"]
                token_purchase.purchase_status = data['status']
                token_purchase.payment_method = TokenPurchase.PaymentMethod.CRYPTO
                token_purchase.convert_rate = amount_coin["convert_rate"]

                token_purchase_network = TokenPurchaseNetwork()
                token_purchase_network.token_purchase = token_purchase
                token_purchase_network.network = Network.objects.get(chain_id=data['network_id'])
                token_purchase_network.from_address = data['wallet_address_from']
                token_purchase_network.to_address = data['wallet_address_to']
                token_purchase_network.tx_hash = data['tx_hash']
                token_purchase_network.mined_at = datetime.fromtimestamp(int(data['mined_at']), tz=pytz.UTC)
                token_purchase_network.transaction_fee = data['gas_fee']
                token_purchase_network.amount = Decimal(str(data['amount']))
                token_purchase_network.symbol = data['symbol']

            token_purchase.save()
            token_purchase_network.save()
            user_balance = None
            if (old_purchase_status is None or old_purchase_status != TokenPurchase.Status.SUCCESS) \
                    and data['status'] == TokenPurchase.Status.SUCCESS:
                user_balance = UserBalanceService.add_token(
                    common_user_id=user.id,
                    token_id=token.id,
                    amount=amount_coin["amount"],
                    cashflow_type=Cashflow.Type.DEPOSIT,
                    division=constant.TokenEarnType.Division.CRYPTO_PURCHASE.value,
                    user=user)

                user_token_expiration = UserTokenExpiration()
                user_token_expiration.token = token
                user_token_expiration.token_purchase = token_purchase
                user_token_expiration.user = user
                user_token_expiration.amount = amount_coin["amount"]
                user_token_expiration.remain_amount = amount_coin["amount"]
                user_token_expiration.expired = False
                user_token_expiration.expiration_date = date.today() + timedelta(days=180)
                user_token_expiration.save()
            else:
                print("Transaction handled.")

            return user_balance

