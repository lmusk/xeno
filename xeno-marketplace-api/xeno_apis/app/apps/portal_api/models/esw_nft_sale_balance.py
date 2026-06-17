# NFT残高テーブル
from django.db import models
from apps.portal_api.models.esw_nft_sale_package_content_detail import ESWNFTSalePackageContentDetail


class ESWNFTSaleBalance(models.Model):
    class Meta:
        db_table = 'esw_nft_sale_balances'
        verbose_name = 'ESW NFT Sale Balances'
        verbose_name_plural = 'ESW NFT Sale Balances'

    id = models.AutoField(primary_key=True)

    group_id = models.IntegerField()

    esw_nft_sale_package_content_detail = models.ForeignKey(
        ESWNFTSalePackageContentDetail, verbose_name="ESW NFT Sale Contents", on_delete=models.PROTECT)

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
