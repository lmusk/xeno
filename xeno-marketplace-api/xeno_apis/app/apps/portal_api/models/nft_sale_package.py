from django.db import models
from apps.portal_api.models.nft_sale import NFTSale
from apps.portal_api.models.token import Token


class NFTSalePackage(models.Model):
    class Meta:
        db_table = 'nft_sale_packages'
        verbose_name = 'NFT Sale packages'
        verbose_name_plural = 'NFT Sale packages'

    id = models.AutoField(primary_key=True)

    nft_sale = models.ForeignKey(
        NFTSale, verbose_name="NFTSale", on_delete=models.PROTECT)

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
