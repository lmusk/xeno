from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models.esw_nft_image_path import ESWNFTImagePath


class ESWNFT(models.Model):
    class Meta:
        db_table = 'esw_nfts'
        verbose_name = 'ESW NFT'

    id = models.BigAutoField(primary_key=True)

    name = models.CharField(
        verbose_name='NFT Name',
        max_length=255,
        null=True
    )
    
    name_en = models.CharField(
        verbose_name='NFT Name EN',
        max_length=255,
        null=True
    )

    serial_id = models.CharField(
        max_length=128, unique=False, null=True, blank=True)

    owner = models.ForeignKey(
        User,
        verbose_name='Owner User',
        on_delete=models.PROTECT,
        null=True,
        blank=True
    )
    
    image_path = models.ForeignKey(
        ESWNFTImagePath, verbose_name="ESW NFT Image Path", on_delete=models.PROTECT, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:owner={self.owner}'
