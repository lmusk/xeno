from django.db import models
from apps.portal_api.models import NFTType, NFTDistributionSource, User
from django.conf import settings


# TODO: no_mint_nftsテーブルデータからnftsテーブルへのデータ移行が完了したら、このモデルは消す

class NoMintNFT(models.Model):
    class Meta:
        db_table = 'no_mint_nfts'
        verbose_name = 'No Mint NFT'

    id = models.AutoField(primary_key=True)

    name = models.CharField(
        verbose_name='NFT name',
        max_length=255,
        null=True
    )

    nft_type = models.ForeignKey(
        NFTType,
        verbose_name='NFT Type',
        on_delete=models.PROTECT
    )

    reference_id = models.IntegerField(
        verbose_name='Game xeno_master tables reference id',
    )

    local_image_path1 = models.CharField(
        verbose_name='Local Image Path 1',
        max_length=255,
    )

    local_image_path2 = models.CharField(
        verbose_name='Local Image Path 2',
        max_length=255,
    )

    owner = models.ForeignKey(
        User,
        verbose_name='Owner User',
        on_delete=models.PROTECT,
        null=True,
        blank=True
    )

    distribution_source = models.ForeignKey(
        NFTDistributionSource,
        on_delete=models.PROTECT,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def local_image_uri1(self):
        return settings.NFT_IMAGE_CDN_URI_PREFIX + self.local_image_path1

    @property
    def local_image_uri2(self):
        return settings.NFT_IMAGE_CDN_URI_PREFIX + self.local_image_path2

    def __str__(self):
        return f'{self.id}:nft_type={self.nft_type}:owner={self.owner}'
