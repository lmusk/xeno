from django.db import models

from apps.portal_api.models.nft_sale_package_content import NFTSalePackageContent


class NFTSalePackageContentDetail(models.Model):
    class Meta:
        db_table = 'nft_sale_package_content_details'
        verbose_name = 'NFT Sale Package Content Details'
        verbose_name_plural = 'NFT Sale Package Content Details'

    id = models.AutoField(primary_key=True)

    nft_sale_package_content = models.ForeignKey(
        NFTSalePackageContent, verbose_name="NFT Sale Package Content", on_delete=models.PROTECT)

    name = models.CharField(
        verbose_name="Name",
        max_length=100,
    )

    campaign_id = models.IntegerField()

    campaign_setting_id = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
