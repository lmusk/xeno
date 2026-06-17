from datetime import datetime
from decimal import Decimal
from typing import TypedDict, Unpack

import pytz

from apps.core.exceptions import CurrencyExchangeRateNotFoundException
from apps.portal_api.models import CurrencyExchangeRate


class CurrencyExchangeRateService:
    def __new__(cls):
        raise NotImplementedError()

    class GetType(TypedDict):
        symbol: str

    @classmethod
    def get(cls, **kwargs: Unpack[GetType]) -> CurrencyExchangeRate:
        exchange_rate = CurrencyExchangeRate.objects.filter(
            symbol=kwargs.get('symbol')
        ).order_by('-created_at').first()

        if exchange_rate is None:
            raise CurrencyExchangeRateNotFoundException()

        return exchange_rate

    class CreateType(TypedDict):
        symbol: str
        rate: Decimal
        rate_timestamp: int

    @classmethod
    def create(cls, **kwargs: Unpack[CreateType]) -> CurrencyExchangeRate:
        symbol = kwargs.get('symbol')

        # CurrencyExchangeRate.objects.filter(id__in=list(
        #     CurrencyExchangeRate.objects.filter(symbol=symbol).order_by('-created_at').values_list('id', flat=True)[6:])
        # ).delete()

        rate_timestamp = datetime.fromtimestamp(kwargs.get('rate_timestamp') / 1000.0, tz=pytz.UTC)
        exchange_rate = CurrencyExchangeRate(symbol=symbol, rate=kwargs.get('rate'),
                                             rate_timestamp=rate_timestamp)
        exchange_rate.save()

        return exchange_rate
