from django.db import models

from apps.portal_api.models import NFTType
from apps.portal_api.models.nft_sale_package import NFTSalePackage


class NFTSalePackageContent(models.Model):
    class Meta:
        db_table = 'nft_sale_package_contents'
        verbose_name = 'NFT Sale Package Contents'
        verbose_name_plural = 'NFT Sale Package Contents'

    id = models.AutoField(primary_key=True)

    nft_sale_package = models.ForeignKey(
        NFTSalePackage, verbose_name="NFT Sale Package", on_delete=models.PROTECT)

    probability = models.DecimalField(
        max_digits=7,
        decimal_places=4
    )

    name = models.CharField(
        verbose_name="Name",
        max_length=100,
    )

    nft_type = models.ForeignKey(
        NFTType,
        verbose_name='NFT Type',
        on_delete=models.PROTECT
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
