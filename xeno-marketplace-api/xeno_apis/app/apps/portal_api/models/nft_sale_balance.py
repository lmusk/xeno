from django.db import models
from apps.portal_api.models.nft_sale_package_content_detail import NFTSalePackageContentDetail


class NFTSaleBalance(models.Model):
    class Meta:
        db_table = 'nft_sale_balances'
        verbose_name = 'NFT Sale Balances'
        verbose_name_plural = 'NFT Sale Balances'

    id = models.AutoField(primary_key=True)

    group_id = models.IntegerField()

    nft_sale_package_content_detail = models.ForeignKey(
        NFTSalePackageContentDetail, verbose_name="NFT Sale Contents", on_delete=models.PROTECT)

    name = models.CharField(
        verbose_name="name",
        max_length=256,
    )

    balance = models.IntegerField()

    max_balance = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
