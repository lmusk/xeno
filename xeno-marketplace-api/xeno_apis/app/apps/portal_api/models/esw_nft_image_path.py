# NFT imageURL管理テーブル

from django.db import models


class ESWNFTImagePath(models.Model):
    class Meta:
        db_table = 'esw_nft_image_paths'
        verbose_name = 'ESW NFT Image Path'

    id = models.BigAutoField(primary_key=True)
    
    image_path = models.CharField(
        verbose_name='Image Path JP',
        max_length=255,
        null=True
    )
    
    image_path_en = models.CharField(
        verbose_name='Image Path EN',
        max_length=255,
        null=True
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
