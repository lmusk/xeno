from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token


class TokenDepositHistory(models.Model):
    class Meta:
        db_table = 'token_deposit_histories'
        verbose_name = 'Token Deposit History'
        verbose_name_plural = 'Deposit Histories'

    id = models.AutoField(primary_key=True)

    token = models.ForeignKey(
        Token, verbose_name="Token", on_delete=models.CASCADE)

    network_from = models.CharField(verbose_name="From", max_length=255, unique=True)
    network_to = models.CharField(verbose_name="To", max_length=255, unique=True)
    network_tx_hash = models.CharField(verbose_name="TX Hash", max_length=255, unique=True)

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)

    def __str__(self):
        return self.id
