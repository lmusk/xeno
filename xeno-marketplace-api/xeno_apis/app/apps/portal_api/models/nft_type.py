from django.db import models


class NFTType(models.Model):
    class Meta:
        db_table = 'nft_types'
        verbose_name = 'NFT Type Master'

    class Code(models.TextChoices):
        XENO = 'XENO'
        WEAPON = 'WEAPON'
        CHARM = 'CHARM'
        NFT_ART = 'NFT-ART'
        NFT_BOX = 'NFT-BOX'

    id = models.IntegerField(
        primary_key=True,
        verbose_name="NFT Type id",
    )

    code = models.CharField(
        unique=True,
        verbose_name="NFT Type Code",
        max_length=20,
    )

    created_at = models.DateTimeField(
        verbose_name='Registration Date',
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        verbose_name='Update Date',
        auto_now=True
    )

    def __str__(self):
        return f'{self.id}:{self.code}'
