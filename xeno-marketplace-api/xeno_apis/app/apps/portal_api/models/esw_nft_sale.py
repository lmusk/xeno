# 購入商品期間テーブル
from django.utils import timezone
from django.db import models


class ESWNFTSale(models.Model):
    class Meta:
        db_table = 'esw_nft_sales'
        verbose_name = 'ESW NFT Sale'
        verbose_name_plural = 'ESW NFT Sale'

    id = models.AutoField(primary_key=True)

    start_date = models.DateTimeField(null=True)

    end_date = models.DateTimeField(null=True)

    min_price = models.DecimalField(
        verbose_name="min_price",
        max_digits=30,
        decimal_places=10,
    )

    name = models.CharField(
        verbose_name="Name",
        max_length=256,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return str(self.id)

    def is_active(self):
        now = timezone.now()
        return self.start_date <= now <= self.end_date
