# 購入商品マスタテーブル
from django.db import models
from apps.portal_api.models.esw_nft_sale import ESWNFTSale
from apps.portal_api.models.token import Token


class ESWNFTSalePackage(models.Model):
    class Meta:
        db_table = 'esw_nft_sale_packages'
        verbose_name = 'ESW NFT Sale packages'
        verbose_name_plural = 'ESW NFT Sale packages'

    id = models.AutoField(primary_key=True)

    esw_nft_sale = models.ForeignKey(
        ESWNFTSale, verbose_name="ESW NFT Sale", on_delete=models.PROTECT)

    token = models.ForeignKey(
        Token, verbose_name="Token", on_delete=models.PROTECT, default=3)

    price = models.DecimalField(
        verbose_name="Price",
        max_digits=30,
        decimal_places=10,
    )

    unit_price = models.DecimalField(
        verbose_name="Unit Price",
        max_digits=30,
        decimal_places=10,
    )

    name = models.CharField(
        verbose_name="Name",
        max_length=256,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
