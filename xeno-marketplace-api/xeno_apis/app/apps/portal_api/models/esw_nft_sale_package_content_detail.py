from django.db import models

from apps.portal_api.models.esw_nft_sale_package_content import ESWNFTSalePackageContent
from apps.portal_api.models.esw_nft_image_path import ESWNFTImagePath


class ESWNFTSalePackageContentDetail(models.Model):
    class Meta:
        db_table = 'esw_nft_sale_package_content_details'
        verbose_name = 'ESW NFT Sale Package Content Details'
        verbose_name_plural = 'ESW NFT Sale Package Content Details'

    id = models.AutoField(primary_key=True)

    esw_nft_sale_package_content = models.ForeignKey(
        ESWNFTSalePackageContent, verbose_name="ESW NFT Sale Package Content", on_delete=models.PROTECT)
    
    name = models.CharField(
        verbose_name="Name JP",
        max_length=100,
        null=True,
    )
    
    name_en = models.CharField(
        verbose_name="Name EN",
        max_length=100,
        null=True,
    )
    
    image_path = models.ForeignKey(
        ESWNFTImagePath, verbose_name="ESW NFT Image Path", on_delete=models.PROTECT, null=True, related_name='content_details_image')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
