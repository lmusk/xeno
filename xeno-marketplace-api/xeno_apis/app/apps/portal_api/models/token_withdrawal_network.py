from django.db import models
from apps.portal_api.models import TokenWithdrawal
from apps.portal_api.models import Network
from apps.portal_api.models import Token


class TokenWithdrawalNetwork(models.Model):
    class Meta:
        db_table = 'token_withdrawal_networks'
        verbose_name = 'Token Withdrawal Networks'

    id = models.BigAutoField(primary_key=True)

    token_withdrawal = models.OneToOneField(
        TokenWithdrawal, verbose_name="Token Withdraw", on_delete=models.PROTECT)

    network = models.ForeignKey(
        Network, verbose_name="Network", on_delete=models.PROTECT)

    amount = models.DecimalField(
        max_digits=50,
        decimal_places=20,
        null=True
    )

    token = models.ForeignKey(
        Token,
        on_delete=models.PROTECT,
        null=True
    )

    from_address = models.CharField(verbose_name="From", max_length=250)

    to_address = models.CharField(verbose_name="To", max_length=250)

    tx_hash = models.CharField(verbose_name="TX Hash", max_length=250)

    transaction_fee = models.DecimalField(
        verbose_name="Transaction Fee",
        max_digits=50,
        decimal_places=20,
    )

    mined_at = models.DateTimeField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
