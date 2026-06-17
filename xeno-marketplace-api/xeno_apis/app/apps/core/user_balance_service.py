from typing import Literal, Optional, TypedDict, Unpack
from apps.core import *
from apps.core.exceptions import *
from apps.portal_api.models import *
from django.db import transaction
from decimal import *
from django.db.models import Q, F
import datetime


class UserBalanceService:
    def __new__(cls):
        raise NotImplementedError()

    class InsufficientBalanceException(Exception):
        pass

    class GetType(TypedDict):
        game_user_id: Optional[str]
        common_user_id: Optional[str]

    @classmethod
    def get(cls, **kwargs: Unpack[GetType]):
        user = UserService.get(**kwargs)
        return UserBalance.objects.filter(user=user).order_by('token_id')

    @classmethod
    def get_with_default_balance(cls, **kwargs):
        user = UserService.get(**kwargs)

        qs = Token.objects.filter(
            (Q(userbalance__user=user) | Q(userbalance__isnull=True)))
        qs = qs.filter(token_code__in=['GXE', 'UXE', 'EPOp'])
        qs = qs.prefetch_related('userbalance').values(
            'id',
            'token_code',
            total_amount=(F('userbalance__credit_card_buy_amount') +
                          F('userbalance__crypto_buy_amount') +
                          F('userbalance__ios_charge_amount') +
                          F('userbalance__android_charge_amount') +
                          F('userbalance__earn_bonus_amount') +
                          F('userbalance__earn_amount')),
            credit_card_buy_amount=F('userbalance__credit_card_buy_amount'),
            crypto_buy_amount=F('userbalance__crypto_buy_amount'),
            ios_charge_amount=F('userbalance__ios_charge_amount'),
            android_charge_amount=F('userbalance__android_charge_amount'),
            earn_bonus_amount=F('userbalance__earn_bonus_amount'),
            earn_amount=F('userbalance__earn_amount'))
        qs = qs.order_by('id')

        return list(qs)

    class AddTokenType(TypedDict):
        user: User | None
        game_user_id: str | None
        common_user_id: str | None
        token_id: int
        amount: Decimal
        division: str | int
        platform_id: int | None
        token_purchase: TokenPurchase | None
        expiration_date: datetime.date | None

    @classmethod
    def add_token(cls, **kwargs: Unpack[AddTokenType]) -> UserBalance:
        with transaction.atomic():
            user = UserService.get(**kwargs)
            token_id = kwargs.get('token_id')
            division = kwargs.get('division')
            if type(division) is int:
                division = constant.TokenEarnType.DivisionDict.get(division)
            cashflow_type = kwargs.get('cashflow_type') or division
            amount = Decimal(str(kwargs.get('amount', 0)))

            platform_id = kwargs.get('platform_id')
            token_purchase = kwargs.get('token_purchase')
            expiration_date = kwargs.get('expiration_date')

            if amount <= 0:
                raise ParameterValidationException(
                    'amount must be greater than 0')

            token = Token.objects.get(pk=token_id)

            user_balance = UserBalance.objects.filter(
                user=user, token=token).select_for_update().first()
            if user_balance is None:
                user_balance = UserBalance(user=user, token=token)

            if division == 'CREDIT_CARD_PURCHASE':
                user_balance.credit_card_buy_amount += amount
            elif division == 'CRYPTO_PURCHASE':
                user_balance.crypto_buy_amount += amount
            elif division == 'EARN':
                user_balance.earn_amount += amount
            elif division == 'EARN_BONUS':
                user_balance.earn_bonus_amount += amount
            elif division == 'GAME_CHARGE':
                if platform_id == 1:  # iOS
                    user_balance.ios_charge_amount += amount
                elif platform_id == 2:  # Android
                    user_balance.android_charge_amount += amount
                else:
                    raise ParameterValidationException(
                        f'GAME_CHARGE does not support platform_id({platform_id}).')
            else:
                raise ParameterValidationException(
                    'Unknown token addition type.')

            user_balance.save()

            if division == TokenEarn.Division.EARN \
                    or division == TokenEarn.Division.EARN_BONUS \
                    or division == TokenEarn.Division.GAME_CHARGE:
                TokenEarn.objects.create(
                    user=user,
                    token=token,
                    amount=amount,
                    earn_division=division,
                    platform_id=platform_id)

            if token_purchase:
                UserTokenExpiration.objects.create(
                    user=user,
                    token_purchase=token_purchase,
                    amount=amount,
                    remain_amount=amount,
                    token=token,
                    expiration_date=expiration_date)

            # Insert data to cashflows
            Cashflow.objects.create(
                side=Cashflow.Side.IN,
                token=token,
                type=cashflow_type,
                user=user,
                amount=amount,
                balance=user_balance.balance)

            return user_balance

    class UseType(TypedDict):
        game_user_id: str | None
        common_user_id: str | None
        token_id: int
        amount: Decimal
        cashflow_type: Cashflow.Type
        platform_id: int | None
        token_withdrawal: TokenWithdrawal | None

    @classmethod
    def use_token(cls, **kwargs: Unpack[UseType]) -> tuple[UserBalance, TokenWithdrawal]:
        with transaction.atomic():
            user = UserService.get(**kwargs)
            token_id = kwargs.get('token_id')
            cashflow_type = kwargs.get('cashflow_type')
            amount = Decimal(str(kwargs.get('amount', 0)))
            platform_id = kwargs.get('platform_id')
            token_withdrawal = kwargs.get('token_withdrawal')

            if cashflow_type == Cashflow.Type.WITHDRAW and token_withdrawal is None:
                raise ParameterValidationException(key='token_withdrawal')
            elif cashflow_type != Cashflow.Type.WITHDRAW and token_withdrawal is not None:
                raise ParameterValidationException(
                    'Do not set token_withdrawal.')

            if amount <= 0:
                raise ParameterValidationException(
                    'amount must be greater than 0')

            try:
                token = Token.objects.get(pk=token_id)
            except Token.DoesNotExist:
                raise ParameterValidationException('Invalid token_id.')

            if token_withdrawal is None:
                token_withdrawal = TokenWithdrawal.objects.create(
                    user=user,
                    token=token,
                    amount=amount,
                    platform_id=platform_id,
                    withdraw_fee=0,
                    withdraw_division=TokenWithdrawal.Division.USED,
                    withdraw_status=TokenWithdrawal.Status.SUCCESS)

            user_balance = cls.__consume_token(
                amount=amount,
                token_withdrawal=token_withdrawal,
                platform_id=platform_id)

            Cashflow.objects.create(
                side=Cashflow.Side.OUT,
                token=token,
                type=cashflow_type,
                user=user,
                amount=amount + token_withdrawal.withdraw_fee,
                balance=user_balance.balance,
            )

        return (user_balance, token_withdrawal)

    @classmethod
    def __consume_token(cls, *, amount: Decimal, token_withdrawal: TokenWithdrawal, platform_id: int) -> UserBalance:
        # print('__consume_token', {
        #       'amount': amount, 'withdraw_fee': token_withdrawal.withdraw_fee, 'platform_id': platform_id})
        with transaction.atomic():
            # 残高チェック
            user_balance = UserBalance.objects.filter(
                user=token_withdrawal.user, token=token_withdrawal.token).select_for_update().first()
            if user_balance is None:
                raise UserInsufficientBalanceException()

            # remain = token_withdrawal.amount
            today = datetime.date.today()

            # コイン消費順設定
            if token_withdrawal.withdraw_division == TokenWithdrawal.Division.USED:
                consume_settings = (
                    'game_bonus_coin',
                    'credit_card_buy_coin',
                    'crypto_buy_coin',
                    'store_buy_coin',
                    'geme_earn_coin',
                )
                consume_fee_settings = []
            elif token_withdrawal.withdraw_division == TokenWithdrawal.Division.WITHDRAW:
                consume_settings = [
                    'geme_earn_coin',
                ]
                consume_fee_settings = (
                    'game_bonus_coin',
                    'credit_card_buy_coin',
                    'crypto_buy_coin',
                    'store_buy_coin',
                    'geme_earn_coin',
                )
            else:
                raise ParameterValidationException(
                    f'Unsuppoted withdraw_division. ({token_withdrawal.withdraw_division})')

            for remain, setttings in [(amount, consume_settings), (token_withdrawal.withdraw_fee, consume_fee_settings)]:
                if remain == 0:
                    continue

                for consume in setttings:
                    if consume == 'credit_card_buy_coin':
                        remain, used = cls.__consume_token_with_expiration_date(
                            token_withdrawal=token_withdrawal,
                            remain=remain,
                            payment_method='CREDIT',
                            today=today)

                        user_balance.credit_card_buy_amount -= used
                        if user_balance.credit_card_buy_amount < 0:
                            raise UserInsufficientBalanceException()  # 通常このエラーはありえない
                    elif consume == 'crypto_buy_coin':
                        remain, used = cls.__consume_token_with_expiration_date(
                            token_withdrawal=token_withdrawal,
                            remain=remain,
                            payment_method='CRYPTO',
                            today=today)

                        user_balance.crypto_buy_amount -= used
                        if user_balance.crypto_buy_amount < 0:
                            raise UserInsufficientBalanceException()  # 通常このエラーはありえない

                    elif consume == 'store_buy_coin':
                        if platform_id == 1:
                            if user_balance.ios_charge_amount == 0:
                                continue
                            if user_balance.ios_charge_amount < remain:
                                use_amount = user_balance.ios_charge_amount
                                remain -= use_amount
                                user_balance.ios_charge_amount = 0
                            else:
                                use_amount = remain
                                user_balance.ios_charge_amount -= use_amount
                                remain = 0
                            TokenWithdrawalUse.objects.create(
                                token_withdrawal=token_withdrawal,
                                ios_charge_amount=use_amount)
                        elif platform_id == 2:
                            if user_balance.android_charge_amount == 0:
                                continue
                            if user_balance.android_charge_amount < remain:
                                use_amount = user_balance.android_charge_amount
                                remain -= use_amount
                                user_balance.android_charge_amount = 0
                            else:
                                use_amount = remain
                                user_balance.android_charge_amount -= use_amount
                                remain = 0
                            TokenWithdrawalUse.objects.create(
                                token_withdrawal=token_withdrawal,
                                android_charge_amount=use_amount)
                        else: # ブラウザーでもゲーム課金のコインを使用可能にする分岐
                            # TODO:リファクタリングが必要
                            if user_balance.android_charge_amount == 0 and user_balance.ios_charge_amount == 0:
                                continue
                            if user_balance.ios_charge_amount < remain and user_balance.ios_charge_amount != 0:
                                use_amount = user_balance.ios_charge_amount
                                remain -= use_amount
                                user_balance.ios_charge_amount = 0
                                TokenWithdrawalUse.objects.create(
                                    token_withdrawal=token_withdrawal,
                                    ios_charge_amount=use_amount)
                            elif  user_balance.ios_charge_amount >= remain:
                                use_amount = remain
                                user_balance.ios_charge_amount -= use_amount
                                remain = 0
                                TokenWithdrawalUse.objects.create(
                                    token_withdrawal=token_withdrawal,
                                    ios_charge_amount=use_amount)
                            elif user_balance.android_charge_amount < remain and user_balance.android_charge_amount != 0:
                                use_amount = user_balance.android_charge_amount
                                remain -= use_amount
                                user_balance.android_charge_amount = 0
                                TokenWithdrawalUse.objects.create(
                                    token_withdrawal=token_withdrawal,
                                    android_charge_amount=use_amount)
                            elif user_balance.android_charge_amount >= remain:
                                use_amount = remain
                                user_balance.android_charge_amount -= use_amount
                                remain = 0
                                TokenWithdrawalUse.objects.create(
                                    token_withdrawal=token_withdrawal,
                                    android_charge_amount=use_amount)

                    elif consume == 'game_bonus_coin':
                        if user_balance.earn_bonus_amount == 0:
                            continue
                        if user_balance.earn_bonus_amount < remain:
                            use_amount = user_balance.earn_bonus_amount
                            remain -= use_amount
                            user_balance.earn_bonus_amount = 0
                        else:
                            use_amount = remain
                            user_balance.earn_bonus_amount -= use_amount
                            remain = 0
                        TokenWithdrawalUse.objects.create(
                            token_withdrawal=token_withdrawal,
                            earn_bonus_amount=use_amount)
                    elif consume == 'geme_earn_coin':
                        if user_balance.earn_amount == 0:
                            continue
                        if user_balance.earn_amount < remain:
                            use_amount = user_balance.earn_amount
                            remain -= use_amount
                            user_balance.earn_amount = 0
                        else:
                            use_amount = remain
                            user_balance.earn_amount -= use_amount
                            remain = 0
                        TokenWithdrawalUse.objects.create(
                            token_withdrawal=token_withdrawal,
                            earn_amount=use_amount)
                    else:
                        XenoException(f'Unsupported consume type({consume}).')

                if remain == 0:
                    continue
                raise UserInsufficientBalanceException()

            user_balance.save()
            return user_balance

    @classmethod
    def __consume_token_with_expiration_date(cls, *, token_withdrawal: TokenWithdrawal, remain: Decimal, today: datetime.date, payment_method: Literal['CREDIT'] | Literal['CRYPTO']):
        # 有効期限ありのトークンチェック
        used = Decimal(0)

        while remain > 0:
            user_token_expiration = UserTokenExpiration.objects.filter(
                user=token_withdrawal.user,
                token=token_withdrawal.token,
                expired=False,
                remain_amount__gt=0,
                expiration_date__gte=today,
                token_purchase__payment_method=payment_method,
            ).order_by('expiration_date', 'created_at', 'id').select_for_update().first()
            print(payment_method, user_token_expiration)

            if user_token_expiration is None:
                break

            if user_token_expiration.remain_amount < remain:
                use_amount = user_token_expiration.remain_amount
                used += use_amount
                remain -= use_amount
                user_token_expiration.remain_amount = 0
                user_token_expiration.save()
            else:
                use_amount = remain
                used += use_amount
                user_token_expiration.remain_amount -= use_amount
                remain = 0
                user_token_expiration.save()

            if payment_method == 'CREDIT':
                TokenWithdrawalUse.objects.create(
                    token_withdrawal=token_withdrawal,
                    user_token_expiration=user_token_expiration,
                    credit_card_buy_amount=use_amount)
            elif payment_method == 'CRYPTO':
                TokenWithdrawalUse.objects.create(
                    token_withdrawal=token_withdrawal,
                    user_token_expiration=user_token_expiration,
                    crypto_buy_amount=use_amount)
            else:
                raise XenoException(
                    f'Unsupported payment method({payment_method}).')

        return (remain, used)

    @classmethod
    def cancel_token_withdrawal(cls, token_withdrawal_id: int):
        with transaction.atomic():
            token_withdrawal = TokenWithdrawal.objects.get(
                pk=token_withdrawal_id)
            uses = TokenWithdrawalUse.objects.filter(
                token_withdrawal=token_withdrawal)
            user_balance = UserBalance.objects.filter(
                user=token_withdrawal.user, token=token_withdrawal.token).select_for_update().first()

            for use in uses:
                user_balance.credit_card_buy_amount += use.credit_card_buy_amount
                user_balance.crypto_buy_amount += use.crypto_buy_amount
                user_balance.ios_charge_amount += use.ios_charge_amount
                user_balance.android_charge_amount += use.android_charge_amount
                user_balance.earn_bonus_amount += use.earn_bonus_amount
                user_balance.earn_amount += use.earn_amount

            user_balance.save()
