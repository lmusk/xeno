from django.db import models


class NFTListingStatus(models.Model):
    class Meta:
        db_table = 'nft_listing_statuses'
        verbose_name = 'NFT Listing Status Master'
        verbose_name_plural = 'NFT Listing Status Master'

    id = models.IntegerField(
        primary_key=True,
        verbose_name="NFT listing status id",
        blank=False,
        null=False,
    )

    code = models.CharField(
        verbose_name="NFT listing status code",
        max_length=20,
        unique=True,
        blank=False,
        null=False,
    )

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)
    updated_at = models.DateTimeField(verbose_name='更新日時', auto_now=True)

    def __str__(self):
        return self.id
