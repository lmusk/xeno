from django.db import models
from apps.portal_api.models import NFTType, NFTDistributionSource, User
from django.conf import settings


class NFT(models.Model):
    class Meta:
        db_table = 'nfts'
        verbose_name = 'NFT'

    class Status(models.TextChoices):
        OPEN = 'OPEN'
        WITHDRAWING = 'WITHDRAWING'
        WITHDRAWED = 'WITHDRAWED'
        LISTING = 'LISTING'
        PURCHASING = 'PURCHASING'
        MINTING = 'MINTING'
        GAME_LOCK = 'GAME_LOCK'
        BURN = 'BURN'
        CLOSED = 'CLOSED'
        IMPORTING = 'IMPORTING'

    id = models.BigAutoField(primary_key=True)

    name = models.CharField(
        verbose_name='NFT name',
        max_length=255,
        null=True
    )

    serial_id = models.CharField(
        max_length=128, unique=True, null=True, blank=True)

    nft_token_id = models.BigIntegerField(
        verbose_name='NFT Token ID',
        unique=True,
        null=True,
    )

    nft_type = models.ForeignKey(
        NFTType,
        verbose_name='NFT Type',
        on_delete=models.PROTECT
    )

    reference_id = models.IntegerField(
        verbose_name='Game xeno_master tables reference id',
        null=True,  # TODO: 一時的な対応
    )

    metadata_uri = models.URLField(
        verbose_name='Meta URI',
        max_length=255,
        null=True,
        blank=True,
    )

    ipfs_image_uri = models.URLField(
        verbose_name='IPFS Image URI',
        blank=True,
        null=True,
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

    status = models.CharField(
        choices=Status.choices,
        max_length=15,
    )

    distribution_source = models.ForeignKey(
        NFTDistributionSource,
        on_delete=models.PROTECT,
        null=True
    )

    is_nft = models.BooleanField(default=True)

    purchased_at = models.DateTimeField(null=True)

    minted_at = models.DateTimeField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def local_image_uri1(self):
        return settings.NFT_IMAGE_CDN_URI_PREFIX + self.local_image_path1

    @property
    def local_image_uri2(self):
        return settings.NFT_IMAGE_CDN_URI_PREFIX + self.local_image_path2

    def __str__(self):
        return f'{self.id}:{self.status}:nft_type={self.nft_type}:owner={self.owner}'
