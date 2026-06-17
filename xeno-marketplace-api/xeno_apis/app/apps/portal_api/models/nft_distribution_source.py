from django.db import models


class NFTDistributionSource(models.Model):
    class Meta:
        db_table = "nft_distribution_sources"
        verbose_name = 'NFT distribution sources'

    id = models.AutoField(primary_key=True)

    name = models.CharField(
        verbose_name='name',
        max_length=255
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(
        verbose_name='Update Date',
        auto_now=True
    )

    def __str__(self):
        return f'{self.id}'
