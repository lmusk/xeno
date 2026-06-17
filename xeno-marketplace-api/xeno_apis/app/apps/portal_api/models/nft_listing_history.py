from django.db import models
from apps.portal_api.models import User, Token, NFT


class NFTListingHistory(models.Model):
    class Meta:
        db_table = 'nft_listing_histories'
        verbose_name = 'NFT Listing Histories'

    class Status(models.TextChoices):
        LIST = 'LIST'
        PRICE_CHANGE = 'PRICE_CHANGE'
        REVOKE = 'REVOKE'
        BUY = 'BUY'
        SELL = 'SELL'

    id = models.BigAutoField(primary_key=True)

    nft_listing_id = models.BigIntegerField()

    nft = models.ForeignKey(NFT, on_delete=models.PROTECT)

    # 履歴作成時点のNFT所有ユーザー
    user = models.ForeignKey(User, on_delete=models.PROTECT)

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    selling_price = models.DecimalField(
        verbose_name="Selling price",
        max_digits=50,
        decimal_places=20,
    )

    status = models.CharField(
        choices=Status.choices,
        max_length=15,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.id}:nft_listing_id={self.nft_listing_id}:user={self.user}:'
