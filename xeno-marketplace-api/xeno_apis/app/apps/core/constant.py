from enum import Enum


class TokenType(Enum):
    GXE = 1
    UXE = 2
    BUSD = 3
    EPOp = 4
    USDT = 5


class PaymentMethod(Enum):
    CREDIT = 1
    CRYPTO = 2


class TokenEarnType:
    class Division(Enum):
        NONE = 0
        EARN = 1
        GAME_CHARGE = 2
        EARN_BONUS = 3
        CREDIT_CARD_PURCHASE = 4
        CRYPTO_PURCHASE = 5

    DivisionDict = {i.value: i.name for i in Division}
