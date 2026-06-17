class XenoException(Exception):
    default_code = 'ERROR'
    default_detail = None

    code = None
    detail = None

    def __init__(self, detail=None, code=None):
        self.detail = detail if detail is not None else self.default_detail
        self.code = code if code is not None else self.default_code

    def __str__(self) -> str:
        return f'{self.code}:{self.detail}'


# Common Exception
# C00**

class ParameterValidationException(XenoException):
    default_code = 'C0001'

    def __init__(self, detail=None, code=None, key: str = None):
        detail = f'Parameter {key} is required.' if key is not None else detail
        super().__init__(detail, code)


class AuthenticationException(XenoException):
    default_code = 'C0002'
    default_detail = 'Authentication error.'


class AccessLimitationException(XenoException):
    default_code = 'C0003'
    default_detail = 'Access limitation error.'


class AuthenticationUserLockedException(XenoException):
    default_code = 'C0004'
    default_detail = 'User locked.'


class AuthenticationExpirationException(XenoException):
    default_code = 'C0005'
    default_detail = 'Expiration error.'


# Wallet Address Exception
# C01**

class WalletAddressDoesNotExistException(XenoException):
    default_code = 'C0101'


class WalletAddressAlreadyExistsException(XenoException):
    default_code = 'C0102'


class WalletAddressUnchangedException(XenoException):
    default_code = 'C0103'


# Email Address Exception
# C02**

class EmailDoesNotExistException(XenoException):
    default_code = 'C0201'


class EmailAlreadyExistsException(XenoException):
    default_code = 'C0202'
    default_detail = 'Email already exists'


class EmailUnchangedException(XenoException):
    default_code = 'C0203'


class EmailDuplicationException(XenoException):
    default_code = 'C0204'


class EmailVerificationException(XenoException):
    default_code = 'C0205'


class EmailVerificationExpireException(XenoException):
    default_code = 'C0206'


class EmailAlreadyLinkedException(XenoException):
    default_code = 'C0207'
    default_detail = 'Email is already linked.'


class UserAlreadyLinkedException(XenoException):
    default_code = 'C0208'
    default_detail = 'User is already linked.'


class DisallowedSingupDomainsException(XenoException):
    default_code = 'C0209'
    default_detail = 'Domain not allowed.'


# User Exception
# C03**

class UserDoesNotExistException(XenoException):
    default_code = 'C0301'
    default_detail = 'User done not exist.'


class UserIdsNotLinkedException(XenoException):
    default_code = 'C0302'
    default_detail = 'game_user_id and common_user_id are not linked.'


class UserAlreadyExistsException(XenoException):
    default_code = 'C0303'
    default_detail = 'User already exists.'


class UserVerificationCodeDoesNotExistsException(XenoException):
    default_code = 'C0304'


class UserVerificationCodeInvalidException(XenoException):
    default_code = 'C0305'
    default_detail = 'Invalid validation code.'


class UserInsufficientBalanceException(XenoException):
    default_code = 'C0306'
    default_detail = 'Insufficient balance.'


class UserWalletAddressIsNotSetException(XenoException):
    default_code = 'C0307'
    default_detail = 'WalletAddress is not set.'


class UserTokenWithdrawException(XenoException):
    default_code = 'C0308'
    default_detail = 'Token withdrawals are not allowed in the user settings.'


class UserNFTWithdrawException(XenoException):
    default_code = 'C0309'
    default_detail = 'NFT withdrawals are not allowed in the user settings.'


class UserNFTOpenBoxException(XenoException):
    default_code = 'C0310'
    default_detail = 'Can not open box NFT.'


class UserTokenWithdrawTotalAmountLimitException(XenoException):
    default_code = 'C0311'
    default_detail = 'The amount available for withdrawal per certain time has been exceeded.'


class UserTokenWithdrawAmountPerTimeLimitException(XenoException):
    default_code = 'C0312'
    default_detail = 'The amount available for withdrawal per time has been exceeded.'


class UserTokenWithdrawNumberOfTimesLimitException(XenoException):
    default_code = 'C0313'
    default_detail = 'The number of withdrawals allowed per certain time has been exceeded.'


class UserNFTPrematureWithdrawalException(XenoException):
    default_code = 'C0314'
    default_detail = 'A waiting period is required after purchasing NFTs before withdrawal.'


class UserTicketBalanceRequestInvalidException(XenoException):
    default_code = 'C0315'
    default_detail = 'Insufficient tickets.'


class UserNFTPurchaseRequestInvalidException(XenoException):
    default_code = 'C0316'
    default_detail = 'Purchase Error'


class UserNFTPurchaseException(XenoException):
    default_code = 'C0317'
    default_detail = 'Can not purchase NFT.'

# NFT Exception
# C04**


class NFTNotFoundException(XenoException):
    default_code = 'C0401'
    default_detail = 'NFT not found.'


# Market Exception
# C05**

class MarketListingNFTNotFoundException(XenoException):
    default_code = 'C0501'
    default_detail = 'NFT not found in listing.'


class MarketDuplicateNFTException(XenoException):
    default_code = 'C0502'
    default_detail = 'Listing already underway.'


class MarketConditionsDoNotmatchException(XenoException):
    default_code = 'C0503'
    default_detail = 'Conditions do not match.'


class MarketPurchaseAuthorityException(XenoException):
    default_code = 'C0504'
    default_detail = 'Purchase authority error.'


class MarketMinimumSellPriceLimitException(XenoException):
    default_code = 'C0505'
    default_detail = 'Minimum sell price limit error.'


class MarketMaximumSellPriceLimitException(XenoException):
    default_code = 'C0506'
    default_detail = 'Maximum sell price limit error.'


class MarketPrematureListingException(XenoException):
    default_code = 'C0507'
    default_detail = 'A waiting period is required after buying an NFT before it can be listed.'


# System Exception
# S****

class SystemTokenWithdrawException(XenoException):
    default_code = 'S0001'
    default_detail = 'Token withdrawals are not allowed in the system settings.'


class SystemNFTWithdrawException(XenoException):
    default_code = 'S0002'
    default_detail = 'NFT withdrawals are not allowed in the system settings.'


# Worker related Exception
# W****

class CurrencyExchangeRateNotFoundException(XenoException):
    default_code = 'W0001'
    default_detail = 'Currency exchange rate not found.'


# Payment related Exception
# P****

class PaymentAmountRequestInvalidException(XenoException):
    default_code = 'P0001'
    default_detail = 'Amount request invalid'


class PaymentCreditRequestInvalidException(XenoException):
    default_code = 'P0002'
    default_detail = 'Credit Validation Flag'
    
class PaymentCreditRequestForterException(XenoException):
    default_code = 'P0003'
    default_detail = 'Credit Forter DECLINED'



# Sale related Exception
# S****

class SaleOpenRequestInvalidException(XenoException):
    default_code = 'S0001'
    default_detail = 'Out of sale period.'
