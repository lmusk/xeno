from django.db import models
from apps.portal_api.models import Token
from apps.portal_api.models import NFT


class NFTListing(models.Model):
    class Meta:
        db_table = 'nft_listings'
        verbose_name = 'NFT Listing'

    id = models.AutoField(primary_key=True)

    nft = models.OneToOneField(NFT, on_delete=models.PROTECT)

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    selling_price = models.DecimalField(
        verbose_name="Selling Price",
        max_digits=50,
        decimal_places=20,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.id}_{self.nft}:token={self.token}:selling_price={self.selling_price}"
