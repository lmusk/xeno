from django.conf import settings
from typing import TypedDict, Unpack
from apps.core import *
from apps.core.exceptions import *
from django.db import transaction
from apps.portal_api.models import *
from django.db.models import Value, F, Q
from decimal import *
from apps.core.web3api import Web3API
from django.utils import timezone
import datetime
from dateutil.relativedelta import relativedelta


class TokenService:
    def __new__(cls):
        raise NotImplementedError()

    class EarnType(TypedDict):
        game_user_id: str | None
        common_user_id: str | None
        token_id: int
        amount: Decimal
        division: int

    @classmethod
    def earn(cls, **kwargs: Unpack[EarnType]):
        '''Token付与'''
        with transaction.atomic():
            user = UserService.get(**kwargs)
            return UserBalanceService.add_token(**kwargs, user=user)

    class UseType(TypedDict):
        game_user_id: str | None
        common_user_id: str | None
        token_id: int
        amount: Decimal
        platform_id: int | None

    @classmethod
    def use(cls, **kwargs: Unpack[UseType]):
        '''Token消費'''
        game_user_id = kwargs.get('game_user_id')
        common_user_id = kwargs.get('common_user_id')
        token_id = kwargs.get('token_id')
        amount = Decimal(str(kwargs.get('amount')))
        platform_id = kwargs.get('platform_id')

        if game_user_id is None and common_user_id is None:
            raise ParameterValidationException(
                'game_user_id or common_user_id is required.')
        if token_id is None:
            raise ParameterValidationException(key='token_id')
        if amount is None or amount <= Decimal(0):
            raise ParameterValidationException('amount must be greater than 0')

        with transaction.atomic():
            user = UserService.get(**kwargs)
            user_balance, _ = UserBalanceService.use_token(
                user=user, token_id=token_id, amount=amount, cashflow_type=Cashflow.Type.USED, platform_id=platform_id)
            return user_balance

    @classmethod
    def marketplace_use(cls, **kwargs: Unpack[UseType]):
        '''Token消費'''
        game_user_id = kwargs.get('game_user_id')
        common_user_id = kwargs.get('common_user_id')
        token_id = kwargs.get('token_id')
        amount = Decimal(str(kwargs.get('amount')))
        platform_id = kwargs.get('platform_id')

        if game_user_id is None and common_user_id is None:
            raise ParameterValidationException(
                'game_user_id or common_user_id is required.')
        if token_id is None:
            raise ParameterValidationException(key='token_id')
        if amount is None or amount <= Decimal(0):
            raise ParameterValidationException('amount must be greater than 0')

        with transaction.atomic():
            user = UserService.get(**kwargs)
            user_balance, token_withdrawal = UserBalanceService.use_token(
                user=user, token_id=token_id, amount=amount, cashflow_type=Cashflow.Type.USED, platform_id=platform_id)
            return (user_balance, token_withdrawal)

    class TransactionsQuerysetType(TypedDict):
        user: User | None
        game_user_id: str | None
        common_user_id: str | None
        division: str | None
        from_date: str | None
        to_date: str | None

    @classmethod
    def transactions_queryset(cls, **kwargs: Unpack[TransactionsQuerysetType]):
        with transaction.atomic():
            user = kwargs.get('user') or UserService.get(**kwargs)
            division = kwargs.get('division')
            from_date = kwargs.get('from_date')
            to_date = kwargs.get('to_date')

            division = division.upper() if division else None
            # EARN
            if division is None or division == TokenEarn.Division.EARN:
                in_qs = TokenEarn.objects.filter(user=user).values(
                    'id', 'user_id',
                    'token_id', 'amount', 'created_at', convert_rate=Value(Decimal(0)),
                    withdraw_fee=Value(Decimal(0)), division=F('earn_division'),
                    tx_hash=Value(''), jpy_amount=Value(0),
                    chain_id=Value(0),
                    status=F('earn_status'), token_payment_method=Value(''), token_amount=Value(Decimal(0)),
                    token_symbol=Value(''),
                )
            # WITHDRAW or USED
            if division is None or division == TokenWithdrawal.Division.WITHDRAW or division == TokenWithdrawal.Division.USED:
                out_qs = TokenWithdrawal.objects.filter(user=user).prefetch_related('tokenwithdrawalnetwork').values(
                    'id', 'user_id',
                    'token_id', 'amount', 'created_at', 'convert_rate',
                    'withdraw_fee', division=F('withdraw_division'),
                    tx_hash=F('tokenwithdrawalnetwork__tx_hash'), jpy_amount=Value(0),
                    chain_id=F('tokenwithdrawalnetwork__network__chain_id'),
                    status=F('withdraw_status'), token_payment_method=Value(''), token_amount=F('tokenwithdrawalnetwork__amount'),
                    token_symbol=Value(''),
                )
            # PURCHASE
            if division is None or division == 'PURCHASE':
                purchase_qs = TokenPurchase.objects.filter(user=user).values(
                    'id', 'user_id',
                    'token_id', 'amount', 'created_at', 'convert_rate',
                    withdraw_fee=Value(Decimal(0)), division=Value('PURCHASE'),
                    tx_hash=F('tokenpurchasenetwork__tx_hash'), jpy_amount=F('tokenpurchasecredit__amount'),
                    chain_id=F('tokenpurchasenetwork__network__chain_id'),
                    status=F('purchase_status'), token_payment_method=F('payment_method'),
                    token_amount=F('tokenpurchasenetwork__amount'),
                    token_symbol=F('tokenpurchasenetwork__symbol'),
                )

            qs = in_qs.union(out_qs).union(purchase_qs)

            if from_date and to_date:
                qs = qs.filter(reated_at__range=[from_date, to_date])
            elif from_date:
                qs = qs.filter(created_at__gte=from_date)
            elif to_date:
                qs = qs.filter(created_at__lte=to_date)

            qs = qs.order_by('-created_at', '-id')

            return qs

    @classmethod
    def withdraw(cls, *,
                 token_id: int,
                 amount: Decimal,  # GXE/UXE コイン数
                 actual_value: Decimal,  # 計算後引き出し数
                 network_id: int,
                 platform_id: int | None,
                 **kwargs):
        with transaction.atomic():
            # Check System TOKEN_WITHDRAWAL
            if not SystemConstraintService.token_withdrawal:
                raise SystemTokenWithdrawException()

            # Check User withdraw_enabled
            user = UserService.get(**kwargs)
            if not user.withdraw_enabled:
                raise UserTokenWithdrawException()

            token = Token.objects.get(pk=token_id)
            if token.token_code != Token.Code.GXE and token.token_code != Token.Code.UXE:
                raise ParameterValidationException(
                    f'Unsupported withdrawal token: {token}')

            # 消費コイン
            amount = Decimal(str(amount)) \
                if not isinstance(amount, Decimal) else amount
            print('amount', amount)

            # actual_value: ポイントから現在のレートを使ったトークンの価値へ変換した値
            if actual_value is None:
                raise ParameterValidationException(key='actual_value')
            actual_value = Decimal(str(actual_value)) \
                if not isinstance(actual_value, Decimal) else actual_value
            # print('actual_value', actual_value)

            actual_values = cls.convert_token_to_actual_value(
                token, amount)
            # print('actual_values', actual_values)
            value1, rate1 = actual_values[0]
            value2, rate2 = actual_values[1]
            if actual_value != value1 and actual_value != value2:
                raise UserTokenWithdrawException(
                    f'Failed to verify withdrawal amount. ({float(actual_value)})')

            # 出金手数料計算
            withdrawal_fee_settings = TokenWithdrawalFee.objects.get(
                network_id=network_id, token=token)
            if withdrawal_fee_settings.fee_type == TokenWithdrawalFee.FeeType.FIXED_VALUE:
                withdraw_fee = withdrawal_fee_settings.value + \
                    withdrawal_fee_settings.additional_fixed_value
            elif withdrawal_fee_settings.fee_type == TokenWithdrawalFee.FeeType.PERCENTAGE:
                withdraw_fee = (amount * (withdrawal_fee_settings.value / 100)).quantize(
                    Decimal('0.00'), rounding=ROUND_UP) + withdrawal_fee_settings.additional_fixed_value
            else:
                raise ParameterValidationException(
                    f'Unsupported fee type. ({withdrawal_fee_settings.fee_type})')
            print('withdraw_fee', withdraw_fee)

            # 承認モード
            approval_required = False

            # Check 一定時間あたりの出金金額制限 (1日 = window_in_hour = 24)
            token_withdrawal_constraint = TokenWithdrawalConstraint.objects.get(
                token=token,
                status=TokenWithdrawalConstraint.Status.ACTIVE)
            window_in_hour = token_withdrawal_constraint.window_in_hour
            accumulated_amount_limit = token_withdrawal_constraint.accumulated_amount_limit

            histories = TokenWithdrawalNetwork.objects.filter(
                ~Q(token_withdrawal__withdraw_status=TokenWithdrawal.Status.FAILURE) & ~Q(
                    token_withdrawal__withdraw_status=TokenWithdrawal.Status.REJECT),
                token_withdrawal__user=user,
                token_withdrawal__token=token,
                created_at__gte=timezone.now() - datetime.timedelta(hours=window_in_hour))

            total_withdraw_amount = Decimal(0)
            for history in histories:
                if history.amount:
                    total_withdraw_amount += history.amount
            if total_withdraw_amount + actual_value > accumulated_amount_limit:
                print(
                    f'total_withdraw_amount={total_withdraw_amount}',
                    f'> accumulated_amount_limit={accumulated_amount_limit}')
                raise UserTokenWithdrawTotalAmountLimitException()

            # Check 一定時間あたりの出金回数制限
            if len(histories) >= token_withdrawal_constraint.accumulated_request_limit:
                raise UserTokenWithdrawTotalAmountLimitException()

            # Check 1回の出金制限（エラー）
            if actual_value > token_withdrawal_constraint.single_amount_limit:
                raise UserTokenWithdrawAmountPerTimeLimitException()

            # Check 1回の出金制限（承認モード）
            if actual_value > token_withdrawal_constraint.approval_required_amount:
                approval_required = True

            try:
                network = Network.objects.get(pk=network_id)
            except Network.DoesNotExist:
                raise ParameterValidationException('Network not found.')

            token_withdrawal = TokenWithdrawal.objects.create(
                user=user,
                amount=amount,
                token=token,
                convert_rate=rate1 if value1 == actual_value else rate2,
                withdrawal_fee=withdrawal_fee_settings,
                withdraw_fee=withdraw_fee,
                platform_id=platform_id,
            )
            print('token_withdrawal', token_withdrawal)

            UserBalanceService.use_token(
                common_user_id=user.id.hex,
                token_id=token.id,
                amount=amount,
                cashflow_type=Cashflow.Type.WITHDRAW,
                platform_id=platform_id,
                token_withdrawal=token_withdrawal,
            )

            # Check 承認モード
            if SystemConstraintService.token_approval_mode or approval_required:
                token_withdrawal.approval_required = True
                token_withdrawal.withdraw_status = TokenWithdrawal.Status.APPROVING
                if SystemConstraintService.token_approval_mode:
                    token_withdrawal.approval_required_reason = 'SYSTEM_APPROVE_REQUIRED'
                else:
                    token_withdrawal.approval_required_reason = 'OVER_LIMIT_AMOUNT'
                token_withdrawal.save()
                return

            # WEB3 Token withdraw
            token_withdrawal.approval_required = False
            token_withdrawal.withdraw_status = TokenWithdrawal.Status.PROCESSING
            token_withdrawal.approval_required_reason = ''
            token_withdrawal.save()

            if token.token_code == Token.Code.GXE:
                web3_token_type = Web3API.Token.GXE
            elif token.token_code == Token.Code.UXE:
                web3_token_type = Web3API.Token.UXE
            elif token.token_code == Token.Code.USDT:
                web3_token_type = Web3API.Token.USDT
            else:
                raise ParameterValidationException(
                    f'Unsupported withdrawal token: {token}')

        try:
            result = Web3API.token_withdraw(
                to=user.wallet_address,
                network_id=str(network.chain_id),
                token_type=str(web3_token_type),
                amount=str(actual_value),
                withdrawal_type='0')
            token_withdrawal.withdraw_status = TokenWithdrawal.Status.CONFIRMING
            token_withdrawal.save()
        except XenoException as e:
            token_withdrawal.withdraw_status = TokenWithdrawal.Status.FAILURE
            token_withdrawal.failure_reason = str(e)
            token_withdrawal.save()

            UserBalanceService.cancel_token_withdrawal(
                token_withdrawal_id=token_withdrawal.id)
            return token_withdrawal

        with transaction.atomic():
            TokenWithdrawalNetwork.objects.create(
                token_withdrawal=token_withdrawal,
                token=token,
                amount=actual_value,
                tx_hash=result.tx_hash,
                network=network,
                from_address=result.from_address,
                to_address=result.to_address,
                transaction_fee=withdraw_fee,
            )

            return token_withdrawal

    # マーケットで販売したNFTの売り上げUSDT出金
    @classmethod
    def market_withdraw(cls):
        """
        このメソッドはマーケット売買時のUSDTを送金します。
        """
        with transaction.atomic():
            now = timezone.now()
            try:
                delay_period = TokenWithdrawalDelayPeriod.objects.first()  # 最初のレコードを取得
                if not delay_period:
                    print("Delay period not found, skipping the whole process.")
                    return  # delay_periodがNoneの場合、関数から抜ける
            except Exception as e:
                raise XenoException('delay period not found.')

            # 以降の処理はdelay_periodが存在する場合のみ実行される

            # 負荷を考えレコードの作成日時古い順の指定件のみ処理
            withdraw_list = NFTSellersPaymentNetwork.objects.filter(
                Q(status=NFTSellersPaymentNetwork.Status.PENDING, tx_hash__in=[None, '']) |
                Q(status=NFTSellersPaymentNetwork.Status.FAILURE)
            ).order_by('created_at')[:50]

            for withdraw in withdraw_list:
                try:
                    if withdraw.to_address is None:
                        raise UserWalletAddressIsNotSetException()

                    delay = relativedelta(years=delay_period.delay_years or 0,
                                          months=delay_period.delay_months or 0,
                                          days=delay_period.delay_days or 0,
                                          hours=delay_period.delay_hours or 0,
                                          minutes=delay_period.delay_minutes or 0)
                    delay_date = withdraw.created_at + delay
                    if now < delay_date:
                        continue  # 現在の日時がdelay_dateより前であればスキップ

                    network = Network.objects.get(pk=settings.BSC_NETWORK_ID)

                    withdraw.status = NFTSellersPaymentNetwork.Status.CONFIRMING
                    result = Web3API.token_withdraw(
                        to=withdraw.to_address,
                        network_id=str(network.chain_id),
                        token_type=str(Web3API.Token.USDT),
                        amount=str(float(withdraw.nft_seller_payment.amount)),
                        withdrawal_type='1'  # 0:Token withdrawl 1:NFT Seller
                    )
                    withdraw.tx_hash = result.tx_hash
                    withdraw.save()

                except Exception as e:
                    print(f"An error occurred for withdrawal {withdraw.id}: {e}")
                    continue  # このイテレーションでのエラーを無視して次に進む

    @classmethod
    def market_withdraw_update_status(cls):
        """
        このメソッドはマーケットのUSDT送金状態を更新します。
        """
        confirming_status = NFTSellersPaymentNetwork.Status.CONFIRMING
        with transaction.atomic():
            withdraw_list = NFTSellersPaymentNetwork.objects.filter(
                status=confirming_status).order_by('created_at')[:50]

        for withdraw in withdraw_list:
            try:
                if withdraw.to_address is None:
                    raise UserWalletAddressIsNotSetException()

                if withdraw.network is None:
                    raise XenoException('Network not found.')

                if withdraw.tx_hash is None:
                    raise XenoException('Transaction is not found.')

                result = Web3API.get_transaction_status(
                    network_id=str(withdraw.network.chain_id),
                    tx_hash=str(withdraw.tx_hash)
                )

                if result.status == NFTSellersPaymentNetwork.Status.SUCCESS and withdraw.status == confirming_status:
                    withdraw.status = NFTSellersPaymentNetwork.Status.SUCCESS
                    withdraw.save()
                elif result.status == NFTSellersPaymentNetwork.Status.FAILURE and withdraw.status == confirming_status:
                    withdraw.status = NFTSellersPaymentNetwork.Status.FAILURE
                    withdraw.save()
                else:
                    print(f'No match stats. status:{result.status}')


            except Exception as e:
                print(
                    f'An error occurred while processing withdraw {withdraw.id}: {str(e)}')
                continue  # このイテレーションでのエラーを無視して次に進む

    @classmethod
    def convert_token_to_actual_value(cls, token: int | Token, point) -> tuple[(Decimal, Decimal), (Decimal, Decimal)]:
        '''Tokenポイントを実際のTokenの価値に変換する。現在のレートと1つ前のレートで計算した値をtupleで返す。

        Parameters:
        -
        token:
            token id or Token ojbect
        point
            GXEp or UEXp

        Returns:
        -
        tuple((Decimal, Decimal), (Decimal, Decimal))
        ((現在のレートで計算した値, レート), (1つ前のレートで計算した値, レート))
        '''

        token_id = token.id if isinstance(token, Token) else token
        point = Decimal(str(point)) \
            if not isinstance(point, Decimal) else point

        point_value = PointValue.objects.get(token_id=token_id).value

        if token_id == 1:  # GXE
            symbol = 'GEXUSD'
        elif token_id == 2:  # UXE
            symbol = 'UXEUSD'
        else:
            raise ParameterValidationException(
                f'Unsupported conversion token. (Token ID={token_id})')

        currency_exchange_rates = CurrencyExchangeRate.objects.filter(
            symbol=symbol).order_by('-created_at')[:2]

        if len(currency_exchange_rates) == 0:
            raise XenoException(
                f'{symbol} rate does not exist.')

        value1 = (point * point_value / currency_exchange_rates[0].rate).quantize(
            Decimal('0.00'), rounding=ROUND_DOWN)
        value2 = (point * point_value / currency_exchange_rates[1].rate).quantize(
            Decimal('0.00'), rounding=ROUND_DOWN) if len(currency_exchange_rates) == 2 else value1

        return ((value1, currency_exchange_rates[0].rate), (value2, currency_exchange_rates[1].rate))
