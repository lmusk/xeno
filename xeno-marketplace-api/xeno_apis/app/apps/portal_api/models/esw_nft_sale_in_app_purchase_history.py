from django.db import models

from apps.portal_api.models import User
from apps.portal_api.models.esw_nft_sale_package import ESWNFTSalePackage
from apps.portal_api.models.token_withdrawal import TokenWithdrawal


class ESWNFTSaleInAppPurchaseHistory(models.Model):
    class Meta:
        db_table = 'esw_nft_sale_in_app_purchase_histories'
        verbose_name = 'ESW NFT Sale in app Histories'

    class Status(models.TextChoices):
        PENDING = 'PENDING'
        CANCELED = 'CANCELED'
        SUCCESS = 'SUCCESS'
        FAIL = 'FAILURE'

    id = models.AutoField(primary_key=True)

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='PENDING'
    )

    esw_nft_sale_package = models.ForeignKey(
        ESWNFTSalePackage, verbose_name="ESW NFT Sale Package", on_delete=models.PROTECT)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    token_withdrawal = models.ForeignKey(
        TokenWithdrawal, verbose_name="ESW NFT Sale Package", on_delete=models.CASCADE,
        null=True
    )

    amount = models.IntegerField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
