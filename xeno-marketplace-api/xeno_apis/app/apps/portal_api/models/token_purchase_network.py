from django.db import models
from apps.portal_api.models import Network, Token
from apps.portal_api.models.token_purchase import TokenPurchase


class TokenPurchaseNetwork(models.Model):
    class Meta:
        db_table = 'token_purchase_networks'
        verbose_name = 'Token purchases networks'

    id = models.BigAutoField(primary_key=True)

    token_purchase = models.ForeignKey(
        TokenPurchase,
        verbose_name="TokenPurchase",
        on_delete=models.PROTECT
    )

    network = models.ForeignKey(Network, verbose_name="Network", on_delete=models.CASCADE)

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
        null=True
    )
    symbol = models.CharField(verbose_name="Symbol", max_length=100, null=True)

    from_address = models.CharField(verbose_name="From", max_length=250)

    to_address = models.CharField(verbose_name="To", max_length=250)

    tx_hash = models.CharField(verbose_name="TX Hash", max_length=250)

    transaction_fee = models.DecimalField(
        verbose_name="Transaction fee",
        max_digits=50,
        decimal_places=20,
    )

    mined_at = models.DateTimeField(verbose_name='Mined at', null=True)

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)
    updated_at = models.DateTimeField(verbose_name='更新日時', auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.token_purchase}:{self.amount}'
