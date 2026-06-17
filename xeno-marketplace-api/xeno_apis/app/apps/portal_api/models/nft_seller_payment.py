from django.db import models
from apps.portal_api.models import Token
from apps.portal_api.models.nft_trade import NFTTrade


class NFTSellerPayment(models.Model):
    class Meta:
        db_table = 'nft_seller_payments'
        verbose_name = 'NFT Sellers Payments'

    class Status(models.TextChoices):
        PROCESSING = 'PROCESSING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'

    id = models.AutoField(primary_key=True)

    nft_trade = models.ForeignKey(NFTTrade, on_delete=models.PROTECT)

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    payment_status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='PROCESSING'
    )

    error_code = models.CharField(max_length=10, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:amount={self.amount}:token={self.token}:payment_status={self.payment_status}'
