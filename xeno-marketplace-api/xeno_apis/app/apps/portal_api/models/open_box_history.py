from django.db import models

from apps.portal_api.models import NFT


class OpenBoxHistory(models.Model):
    class Meta:
        db_table = 'open_box_histories'
        verbose_name = 'OpenBoxHistory'

    id = models.BigAutoField(
        primary_key=True
    )

    nft = models.ForeignKey(NFT, on_delete=models.PROTECT)

    nft_token_id = models.BigIntegerField(
        verbose_name='NFT Token ID',
        unique=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.nft_token_id}'
