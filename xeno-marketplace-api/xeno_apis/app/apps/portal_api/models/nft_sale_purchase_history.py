from django.db import models

from apps.portal_api.models import User
from apps.portal_api.models.nft_sale import NFTSale


class NFTSalePurchaseHistory(models.Model):
    class Meta:
        db_table = 'nft_sale_purchase_histories'
        verbose_name = 'NFT Sale History'

    class Status(models.TextChoices):
        PENDING = 'PENDING'
        CANCELED = 'CANCELED'
        SUCCESS = 'SUCCESS'
        FAIL = 'FAIL'

    class PaymentMethod(models.TextChoices):
        CRYPTO = 'CRYPTO'
        CREDIT = 'CREDIT'
        COUPON = 'COUPON'

    id = models.AutoField(primary_key=True)

    nft_sale = models.ForeignKey(
        NFTSale, verbose_name="NFT Sale", on_delete=models.PROTECT)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    package_id = models.IntegerField(null=True)

    token_code = models.CharField(
        verbose_name="token_code",
        max_length=10,
    )

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='PENDING'
    )

    payment_method = models.CharField(
        choices=PaymentMethod.choices,
        max_length=20,
        default='CRYPTO'
    )

    tx_hash = models.CharField(
        verbose_name="TX Hash", max_length=255, unique=True, null=True)

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )
    network_chain_id = models.IntegerField(null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
