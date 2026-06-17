from django.db import models


class CurrencyExchangeRate(models.Model):
    class Meta:
        db_table = 'currency_exchange_rates'

    id = models.BigAutoField(primary_key=True)
    symbol = models.CharField(max_length=8)
    rate = models.DecimalField(max_digits=50, decimal_places=20)
    rate_timestamp = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.id}:{self.symbol}:{self.rate}'
