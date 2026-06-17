from typing import Optional, TypedDict, Unpack
from apps.core.exceptions import *
from apps.core.mail_messages import get_email_login_messages, get_game_api_linkage_messages, get_game_api_register_messages, get_email_linkage_request_messages, get_verification_code_for_email_update_messages
from apps.portal_api.models import *
from django.core.mail import send_mail
from django.db import transaction
from django.conf import settings
from django.db.models import Q
from apps.core.utils.generators import make_safe_uppercase_token
from django.contrib.auth.hashers import make_password
from zoneinfo import ZoneInfo
from web3.auto import w3
from eth_account.messages import encode_defunct
from django.utils.translation import gettext as _, activate
from django.utils import timezone
import datetime
import jwt
import time
import uuid

JST = ZoneInfo('Asia/Tokyo')


class UserService:
    def __new__(cls):
        raise NotImplementedError()

    class GetOrCreateByEmailType(TypedDict):
        email: str

    class ExistsType(TypedDict):
        game_user_id: Optional[str]
        common_user_id: Optional[str]

    class UpdatePasswordType(TypedDict):
        game_user_id: Optional[str]
        common_user_id: Optional[str]
        password: str

    @classmethod
    def createTemporaryUser(cls, *, game_user_id: str, **kwargs) -> User:
        '''Create Temporary User'''
        if game_user_id is None:
            raise ParameterValidationException(key='game_user_id')

        with transaction.atomic():
            if User.objects.filter(game_user_id=game_user_id).exists():
                raise UserAlreadyExistsException(
                    'The user with game_user_id already exists.')

            return User.objects.create(
                game_user_id=game_user_id,
                credit_valid_flag=True,
                status=User.Status.ACTIVE)

    class GetUserType(TypedDict):
        user: User | None
        id: int | None
        game_user_id: str | None
        common_user_id: str | None
        email: str | None

    @classmethod
    def get(cls, **kwargs: Unpack[GetUserType]) -> User:
        if 'user' in kwargs:
            return kwargs.get('user')

        common_user_id = kwargs.get('common_user_id')
        game_user_id = kwargs.get('game_user_id')
        id = kwargs.get('id')
        email = kwargs.get('email')

        if common_user_id is None and id is None and game_user_id is None and email is None:
            raise ParameterValidationException(
                'Parameter common_user_id(or id) or game_user_id or email is required.')

        if common_user_id and id:
            raise ParameterValidationException(
                'Parameter common_user id and id cannot be specified at the same time.')

        if id is not None:
            common_user_id = id

        if email and (common_user_id or game_user_id):
            raise ParameterValidationException(
                'Parameter User ID(id or game_user_id or common_user_id) and email cannot be specified at the same time.')

        try:
            if common_user_id:
                user = User.objects.get(pk=common_user_id)
            elif game_user_id:
                user = User.objects.get(game_user_id=game_user_id)
            else:
                user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise UserDoesNotExistException()

        if common_user_id and game_user_id:
            if user.id.hex != common_user_id or user.game_user_id != game_user_id:
                raise UserIdsNotLinkedException()

        return user

    @classmethod
    def send_verification_code_for_email_login(cls, email: str, language: str = 'EN', signup: bool = False, login: bool = False) -> UserLoginVerificationToken:
        email = email.lower()
        language = language.upper()

        with transaction.atomic():
            verification_code = make_safe_uppercase_token(16)

            verification = UserLoginVerificationToken.objects.filter(
                email=email).first()

            if verification:
                verification.verification_code = verification_code
                verification.wallet_address = None
            else:
                verification = UserLoginVerificationToken(
                    email=email,
                    verification_code=verification_code
                )
            verification.expires_at = timezone.now() + datetime.timedelta(minutes=3)
            verification.save()

            # Send mail
            mail_language = 'ja' if language == 'JP' else 'en'
            if signup:
                title, message = get_game_api_register_messages(
                    mail_language,
                    minutes=3,
                    verification_code=verification_code)
            elif login:
                title, message = get_email_login_messages(
                    mail_language,
                    expires_at=f'{verification.expires_at.astimezone(JST).strftime("%Y-%m-%d %H:%M:%S")} JST',
                    verification_code=verification_code)
            else:
                title, message = get_game_api_linkage_messages(
                    mail_language,
                    minutes=3,
                    verification_code=verification_code)

            send_mail(
                title,
                message,
                settings.EMAIL_FROM,
                [email],
                fail_silently=False)

            return verification

    @classmethod
    def get_verification_code_for_wallet_address_login(cls, wallet_address: str):
        try:
            user = User.objects.get(wallet_address=wallet_address)
            auto_token = cls.set_auth_token(
                user, int(time.time()) + 60 * 2)  # 2min
            return auto_token
        except User.DoesNotExist:
            raise WalletAddressDoesNotExistException(
                'Wallet address does not exist.')

    class GetVerificationCodeForWalletAddressUpdateType(TypedDict):
        user: User | None
        user_id: int | None
        wallet_address: str

    @classmethod
    def get_verification_code_for_wallet_address_update(cls, **kwargs: Unpack[GetVerificationCodeForWalletAddressUpdateType]):
        with transaction.atomic():
            user = kwargs.get('user') or User.objects.get(
                pk=kwargs.get('user_id'))
            wallet_address = kwargs.get('wallet_address')

            if user.wallet_address is not None and user.wallet_address == wallet_address:
                raise WalletAddressUnchangedException(
                    'No change to wallet address.')

            if User.objects.filter(wallet_address=wallet_address).exclude(pk=user.id).exists():
                raise WalletAddressAlreadyExistsException(
                    'Wallet address already exists.')

            try:
                user_verification_token = UserVerificationToken.objects.get(
                    user=user)
                user_verification_token.delete()
            except:
                pass

            verification_code = jwt.encode(
                payload={
                    'user_id': user.id.hex,
                    'exp': int(time.time()) + 60 * 2,  # 2min
                    'nonce': uuid.uuid4().hex,
                },
                key=settings.SECRET_KEY,
                algorithm='HS256')

            user_verification_token = UserVerificationToken(
                user=user,
                new_wallet_address=wallet_address,
                verification_code=verification_code,
            )
            user_verification_token.save()

            return verification_code

    class LoginEmailType(TypedDict):
        email: str
        verification_code: str
        ip_address: str

    @classmethod
    def login_email(cls, **kwargs: Unpack[LoginEmailType]) -> tuple[User, str]:
        email = kwargs.get('email')
        verification_code = kwargs.get('verification_code')
        ip_address = kwargs.get('ip_address')

        if email is None:
            raise ParameterValidationException('Parameter email is required.')
        if verification_code is None:
            raise ParameterValidationException(
                'Parameter verification_code is required.')

        email = email.lower()

        with transaction.atomic():
            verification = UserLoginVerificationToken.objects.filter(
                email=email).first()
            if verification is None or verification.verification_code != verification_code:
                raise AuthenticationException('Invalid verification code.')
            if verification.expires_at < timezone.now():
                raise AuthenticationException('Invalid verification code.')

            try:
                user = User.objects.get(
                    email=email, login_enabled=True)
            except User.DoesNotExist:
                raise EmailDoesNotExistException(
                    'Email address not registered.')

            verification.delete()

            if user.status != User.Status.ACTIVE:
                raise AuthenticationUserLockedException()

            UserLoginHistory.objects.create(user=user, ip_address=ip_address)

            auth_token = cls.set_auth_token(
                user, exp=int(time.time()) + 60 * 60 * 24 * 1)  # 1day

            return (user, auth_token)

    class LoginWalletAddressType(TypedDict):
        wallet_address: str
        signature: str
        ip_address: str

    @classmethod
    def login_wallet_address(cls, **kwargs: Unpack[LoginWalletAddressType]) -> tuple[User, str]:
        with transaction.atomic():
            try:
                wallet_address = kwargs.get('wallet_address')
                signature = kwargs.get('signature')
                ip_address = kwargs.get('ip_address')

                user = User.objects.get(
                    wallet_address=wallet_address, login_enabled=True)

                if user.status != User.Status.ACTIVE:
                    raise AuthenticationUserLockedException()

                signed_wallet_address = w3.eth.account.recover_message(
                    encode_defunct(text=user.auth_token), signature=signature)

                if wallet_address != signed_wallet_address:
                    raise Exception(
                        f'wallet_address != signed_wallet_address: wallet_address={wallet_address} signed_wallet_address={signed_wallet_address}')

                # check exp
                jwt.decode(
                    user.auth_token, settings.SECRET_KEY, 'HS256')

                UserLoginHistory.objects.create(
                    user=user, ip_address=ip_address)

                auth_token = cls.set_auth_token(
                    user, exp=int(time.time()) + 60 * 60 * 24 * 1)  # 1day

                return (user, auth_token)
            except jwt.ExpiredSignatureError:
                raise AuthenticationException(
                    'Authentication error. (expired)')
            except AuthenticationUserLockedException as e:
                raise e
            except Exception as e:
                raise AuthenticationException('Authentication error.')

    @classmethod
    def create_by_email(cls, *, email: str, verification_code: str, ip_address: str, country_code: str = None, game_user_id: str = None):
        with transaction.atomic():
            try:
                verification_token = UserLoginVerificationToken.objects.get(
                    email=email, verification_code=verification_code)
                if verification_token.expires_at < timezone.now():
                    verification_token.delete()
                    raise AuthenticationExpirationException()
            except UserLoginVerificationToken.DoesNotExist:
                raise AuthenticationException()

            if User.objects.filter(email=email).exists():
                raise UserAlreadyExistsException()

            user = User.objects.create(
                email=email,
                login_enabled=True,
                country_code=country_code,
                game_user_id=game_user_id,
                credit_valid_flag=True,
                status=User.Status.ACTIVE,
            )

            verification_token.delete()

            if game_user_id is None:
                UserLoginHistory.objects.create(
                    user=user, ip_address=ip_address)
                auth_token = cls.set_auth_token(
                    user, exp=int(time.time()) + 60 * 60 * 24 * 1)  # 1day
                return (user, auth_token)
            else:
                return user

    @classmethod
    def update_temp_to_regular_user(cls, *, game_user_id: str, email: str, verification_code: str) -> User:
        '''仮ユーザーを本登録ユーザにする'''
        email = email.lower()

        with transaction.atomic():
            # 認証コード確認
            try:
                verification_token = UserLoginVerificationToken.objects.get(
                    email=email, verification_code=verification_code)
                if verification_token.expires_at < timezone.now():
                    verification_token.delete()
                    raise AuthenticationExpirationException()
            except UserLoginVerificationToken.DoesNotExist:
                raise AuthenticationException()

            # リンク済みチェック（本登録済みのemailがある）
            if User.objects.filter(email=email, status=User.Status.ACTIVE).exists():
                raise EmailAlreadyExistsException()

            # 仮登録ユーザーを本登録にする
            user = User.objects.filter(
                game_user_id=game_user_id, status=User.Status.ACTIVE).first()
            if not user:
                raise UserDoesNotExistException()
            if user.email:
                raise UserAlreadyLinkedException()
            user.email = email
            user.credit_valid_flag = True
            user.save()

            verification_token.delete()

            return user

    class UpdateEmailRequestType(TypedDict):
        game_user_id: str
        mail_address: str
        language: str

    @classmethod
    def email_linkage_request(cls, **kwargs: Unpack[UpdateEmailRequestType]) -> User:
        game_user_id = kwargs.get('game_user_id')
        new_email = kwargs.get('mail_address')
        language = kwargs.get('language', 'EN').upper()

        if game_user_id is None:
            raise ParameterValidationException(key='game_user_id')
        if new_email is None:
            raise ParameterValidationException(key='mail_address')

        new_email = new_email.lower()

        with transaction.atomic():
            try:
                user = User.objects.get(
                    game_user_id=game_user_id,
                    status=User.Status.ACTIVE)
            except User.DoesNotExist:
                raise UserDoesNotExistException(
                    f'User not found. (game_user_id={game_user_id})')

            if user.email is not None and user.email.lower() == new_email:
                raise EmailUnchangedException(
                    f'No change to email address. ({new_email})')

            try:
                user_verification_token = UserVerificationToken.objects.get(
                    user=user)
                user_verification_token.delete()
            except UserVerificationToken.DoesNotExist:
                pass

            verification_code = make_safe_uppercase_token(16)

            user_verification_token = UserVerificationToken.objects.create(
                user=user,
                new_email=new_email,
                verification_code=verification_code,
                expires_at=timezone.now() + datetime.timedelta(minutes=3)
            )

            mail_language = 'ja' if language == 'JP' else 'en'
            title, message = get_email_linkage_request_messages(
                mail_language,
                verification_code=verification_code,
                minutes=3)

            send_mail(
                title,
                message,
                settings.EMAIL_FROM,
                [new_email],
                fail_silently=False)

            return verification_code

    @classmethod
    def linkage_with_verification(cls, *, game_user_id: str, verification_code: str) -> User:
        if not game_user_id:
            raise ParameterValidationException(key='game_user_id')
        if not verification_code:
            raise ParameterValidationException(key='verification_code')

        with transaction.atomic():
            # 認証コードチェック
            try:
                user_verification_token = UserVerificationToken.objects.get(
                    user__game_user_id=game_user_id)
                if user_verification_token.expires_at < timezone.now():
                    user_verification_token.delete()
                    raise AuthenticationExpirationException()
            except UserVerificationToken.DoesNotExist:
                raise AuthenticationException('Invalid verification_code.')

            if user_verification_token.verification_code != verification_code:
                raise AuthenticationException('Invalid verification_code.')

            user_verification_token.delete()
            email = user_verification_token.new_email.lower()

            return cls.linkage(game_user_id=game_user_id, email=email)

    @classmethod
    def linkage(cls, *, game_user_id: str, email: str) -> User:
        if not game_user_id:
            raise ParameterValidationException(key='game_user_id')
        if not email:
            raise ParameterValidationException(key='email')
        email = email.lower()

        with transaction.atomic():
            # 仮登録ユーザー(email無し)取得
            try:
                temp_user = User.objects.get(
                    game_user_id=game_user_id, status=User.Status.ACTIVE)
                if temp_user.email is not None:
                    raise EmailAlreadyLinkedException()
            except User.DoesNotExist:
                raise UserDoesNotExistException()

            # 本登録ユーザー(emailあり)取得
            user = User.objects.filter(
                email=email, status=User.Status.ACTIVE).first()
            if not user:
                raise UserDoesNotExistException()

            if user.game_user_id:
                # すでにリンク済みなら何もしないで同じuserを返す
                return user

            # 仮登録ユーザーを無効にする
            temp_user.status = User.Status.INACTIVE
            temp_user.auth_token = None
            temp_user.email = None
            temp_user.game_user_id = None
            temp_user.save()

            # リンク
            user.game_user_id = game_user_id
            user.save()

            # 資産統合 仮登録ユーザーから資産を引き継ぐ
            # Cashflow コピー
            # データのコピーでModelのauto_now_addとauto_nowを一時的に無効にする (TODO: コピーの方法は変えた方が良い)
            Cashflow._meta.get_field(
                'created_at').auto_now_add = False
            Cashflow._meta.get_field(
                'updated_at').auto_now = False
            cashflows = Cashflow.objects.filter(user=temp_user)
            for cashflow in cashflows:
                cashflow.id = None
                cashflow.user = user
                cashflow.save()
            Cashflow._meta.get_field(
                'created_at').auto_now_add = True
            Cashflow._meta.get_field(
                'updated_at').auto_now = True

            # TokenEarn コピー
            TokenEarn._meta.get_field(
                'created_at').auto_now_add = False
            TokenEarn._meta.get_field(
                'updated_at').auto_now = False
            token_earns = TokenEarn.objects.filter(user=temp_user)
            for token_earn in token_earns:
                token_earn.id = None
                token_earn.user = user
                token_earn.save()
            TokenEarn._meta.get_field(
                'created_at').auto_now_add = True
            TokenEarn._meta.get_field(
                'updated_at').auto_now = True

            # TokenWithdrawal, TokenWithdrawalUse コピー
            TokenWithdrawal._meta.get_field(
                'created_at').auto_now_add = False
            TokenWithdrawal._meta.get_field(
                'updated_at').auto_now = False
            TokenWithdrawalUse._meta.get_field(
                'created_at').auto_now_add = False
            token_withdrawals = TokenWithdrawal.objects.filter(user=temp_user)
            for token_withdrawal in token_withdrawals:
                old_token_withdrawal_id = token_withdrawal.id

                # TokenWithdrawal コピー
                token_withdrawal.id = None
                token_withdrawal.user = user
                token_withdrawal.save()

                # TokenWithdrawalUse コピー
                token_withdrawal_uses = TokenWithdrawalUse.objects.filter(
                    token_withdrawal=old_token_withdrawal_id)
                for token_withdrawal_use in token_withdrawal_uses:
                    token_withdrawal_use.id = None
                    token_withdrawal_use.token_withdrawal = token_withdrawal
                    token_withdrawal_use.save()
            TokenWithdrawal._meta.get_field(
                'created_at').auto_now_add = True
            TokenWithdrawal._meta.get_field(
                'updated_at').auto_now = True
            TokenWithdrawalUse._meta.get_field(
                'created_at').auto_now_add = True

            # NFTオーナー変更
            nfts = NFT.objects.filter(owner=temp_user)
            for nft in nfts:
                nft.owner = user
                nft.save()

            # UserBalancesマージ
            UserBalance._meta.get_field(
                'created_at').auto_now_add = False  # TODO あとで修正
            UserBalance._meta.get_field(
                'updated_at').auto_now = False  # TODO あとで修正
            temp_user_balances = UserBalance.objects.filter(user=temp_user)
            for temp_user_balance in temp_user_balances:
                try:
                    user_balance = UserBalance.objects.get(
                        user=user, token=temp_user_balance.token)
                    user_balance.credit_card_buy_amount += temp_user_balance.credit_card_buy_amount
                    user_balance.crypto_buy_amount += temp_user_balance.crypto_buy_amount
                    user_balance.ios_charge_amount += temp_user_balance.ios_charge_amount
                    user_balance.android_charge_amount += temp_user_balance.android_charge_amount
                    user_balance.earn_bonus_amount += temp_user_balance.earn_bonus_amount
                    user_balance.earn_amount += temp_user_balance.earn_amount
                    user_balance.save()
                except UserBalance.DoesNotExist:
                    user_balance = temp_user_balance
                    user_balance.id = None
                    user_balance.user = user
                    user_balance.save()
            UserBalance._meta.get_field(
                'created_at').auto_now_add = True  # TODO あとで修正
            UserBalance._meta.get_field(
                'updated_at').auto_now = True  # TODO あとで修正

            return user

    class GetVerificationCodeForEmailUpdateType(TypedDict):
        user: User | None
        user_id: int | None
        email: str
        language: str | None

    @classmethod
    def get_verification_code_for_email_update(cls, **kwargs: Unpack[GetVerificationCodeForEmailUpdateType]):
        with transaction.atomic():
            user = kwargs.get('user') or User.objects.get(
                pk=kwargs.get('user_id'))
            email = kwargs.get('email').lower()
            language = kwargs.get('language', 'EN').upper()

            if user.email is not None and user.email.lower() == email:
                raise EmailUnchangedException('No change to email address.')

            if User.objects.filter(email=email).exclude(pk=user.id).exists():
                raise EmailAlreadyExistsException()

            try:
                user_verification_token = UserVerificationToken.objects.get(
                    user=user)
                user_verification_token.delete()
            except:
                pass

            verification_code = make_safe_uppercase_token(16)

            user_verification_token = UserVerificationToken.objects.create(
                user=user,
                new_email=email,
                verification_code=verification_code,
                expires_at=timezone.now() + datetime.timedelta(minutes=3),
            )

            # Send mail
            mail_language = 'ja' if language == 'JP' else 'en'
            title, message = get_verification_code_for_email_update_messages(
                mail_language,
                expires_at=f'{user_verification_token.expires_at.astimezone(JST).strftime("%Y-%m-%d %H:%M:%S")} JST',
                verification_code=verification_code,
            )

            send_mail(
                title,
                message,
                settings.EMAIL_FROM,
                [email],
                fail_silently=False)

            return verification_code

    class UpdateEmailType(TypedDict):
        user: User | None
        user_id: int | None
        email: str
        verification_code: str

    @classmethod
    def update_email(cls, **kwargs: Unpack[UpdateEmailType]) -> User:
        with transaction.atomic():
            user = kwargs.get('user') or User.objects.get(
                pk=kwargs.get('user_id'))
            email = kwargs.get('email')
            verification_code = kwargs.get('verification_code')

            try:
                user_verification_token = UserVerificationToken.objects.get(
                    user=user)
                if user_verification_token.expires_at < timezone.now():
                    user_verification_token.delete()
                    raise AuthenticationExpirationException()
            except UserVerificationToken.DoesNotExist:
                raise AuthenticationException()

            if user_verification_token.verification_code != verification_code:
                raise UserVerificationCodeInvalidException()

            new_email = user_verification_token.new_email

            if email != new_email:
                raise AuthenticationException()

            if User.objects.filter(~Q(pk=user.id), email=new_email, status=User.Status.ACTIVE).exists():
                raise EmailDuplicationException(
                    f'Duplicate email address with another user. ({new_email})')

            user_verification_token.delete()

            user.email = new_email
            user.save()

            UserHistory.create(user)

            return user

    class UpdateWalletAddressType(TypedDict):
        wallet_address: str
        signature: str

    @classmethod
    def update_wallet_address(cls, **kwargs: Unpack[UpdateWalletAddressType]) -> User:
        with transaction.atomic():
            try:
                user = kwargs.get('user') or User.objects.get(
                    pk=kwargs.get('user_id'))
                wallet_address = kwargs.get('wallet_address')
                signature = kwargs.get('signature')

                try:
                    user_verification_token = UserVerificationToken.objects.get(
                        user=user)
                except UserVerificationToken.DoesNotExist:
                    raise AuthenticationException()

                signed_wallet_address = w3.eth.account.recover_message(
                    encode_defunct(text=user_verification_token.verification_code), signature=signature)

                if wallet_address != signed_wallet_address:
                    raise AuthenticationException(
                        f'wallet_address != signed_wallet_address: wallet_address={wallet_address} signed_wallet_address={signed_wallet_address}')

                if user_verification_token.new_wallet_address != wallet_address:
                    raise AuthenticationException()

                # check exp
                jwt.decode(
                    user_verification_token.verification_code,
                    settings.SECRET_KEY,
                    'HS256')

                if User.objects.filter(wallet_address=wallet_address).exclude(pk=user.id).exists():
                    raise WalletAddressAlreadyExistsException(
                        'Wallet address already exists.')

                user.wallet_address = wallet_address
                user.save()

                UserHistory.create(user)

                return user
            except jwt.ExpiredSignatureError:
                raise AuthenticationException(
                    'Authentication error. (expired)')
            except Exception as e:
                raise e

    @classmethod
    def exists(cls, data: ExistsType) -> bool:
        return User.objects.filter(game_user_id=data['game_user_id']).exists()

    @classmethod
    def update_password(cls, data: UpdatePasswordType = {}, **kwargs):
        with transaction.atomic():
            user = kwargs.get('user') or cls.get(data, **kwargs)
            password = kwargs.get('password') or data.get('password')

            user.password = make_password(password)
            user.save()

            UserHistory.create(user)

    @classmethod
    def set_auth_token(cls, user: User, exp: int) -> str:
        auth_token = jwt.encode(
            payload={
                'user_id': user.id.hex,
                'exp': exp,
                'nonce': uuid.uuid4().hex,
            },
            key=settings.SECRET_KEY,
            algorithm='HS256'
        )

        user.auth_token = auth_token
        user.save()

        return auth_token

    class CreateGameEntryType(TypedDict):
        user: User
        platform: str
        email: str

    @classmethod
    def create_game_entry_request(cls, **kwargs: Unpack[CreateGameEntryType]) -> GameEntryRequest:
        game_entry = GameEntryRequest(
            user=kwargs.get('user'),
            platform=kwargs.get('platform'),
            email=kwargs.get('email')
        )
        game_entry.save()
        return game_entry

    @classmethod
    def email_domain_is_valid(cls, email: str, raise_exception=False):
        if '@' in email:
            domain = email.lower().split('@')[1]
            is_valid = AllowedSignupDomain.objects.filter(domain=domain, enabled=True).exists()
        else:
            is_valid = False
        if not is_valid and raise_exception:
            raise DisallowedSingupDomainsException()
        return is_valid

    @classmethod
    def logout_user(cls,  user: User, **kwargs):
        '''destroy auth token'''
        user.auth_token = None
        user.save()
        
        auth_token = user.auth_token
        return auth_token