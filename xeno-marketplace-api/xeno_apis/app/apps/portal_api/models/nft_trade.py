from django.db import models
from apps.portal_api.models import Token, User, NFT, MarketplaceFee


class NFTTrade(models.Model):
    class Meta:
        db_table = 'nft_trades'
        verbose_name = 'NFT Trades'

    id = models.AutoField(primary_key=True)

    nft_listing_id = models.BigIntegerField()

    nft = models.ForeignKey(NFT, on_delete=models.PROTECT)

    seller_user = models.ForeignKey(User,
                                    related_name="seller_user", on_delete=models.PROTECT)

    buyer_user = models.ForeignKey(User,
                                   related_name="buyer_user", on_delete=models.PROTECT)

    price = models.DecimalField(
        verbose_name="Price",
        max_digits=50,
        decimal_places=20,
    )

    royalities = models.DecimalField(
        verbose_name="Value",
        max_digits=5,
        decimal_places=2,
    )

    trade_fee = models.DecimalField(
        verbose_name="Trade Fee",
        max_digits=5,
        decimal_places=2,
    )

    marketplace_fee = models.ForeignKey(MarketplaceFee, on_delete=models.PROTECT)

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.id}"
