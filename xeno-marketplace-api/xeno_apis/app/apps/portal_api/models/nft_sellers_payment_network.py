from django.db import models
from apps.portal_api.models import Network
from apps.portal_api.models.nft_seller_payment import NFTSellerPayment


class NFTSellersPaymentNetwork(models.Model):
    class Meta:
        db_table = 'nft_seller_payment_networks'
        verbose_name = 'NFT Sellers Payment Networks'

    id = models.BigAutoField(primary_key=True)

    class Status(models.TextChoices):
        PENDING = 'PENDING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'
        CLOSE = 'CLOSE'

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='PENDING'
    )
    
    nft_seller_payment = models.ForeignKey(
        NFTSellerPayment, on_delete=models.PROTECT)

    network = models.ForeignKey(
        Network, verbose_name="Network", on_delete=models.PROTECT)

    from_address = models.CharField(verbose_name="From", max_length=250)

    to_address = models.CharField(verbose_name="To", max_length=250)

    tx_hash = models.CharField(verbose_name="TX Hash", max_length=250)

    transaction_fee = models.DecimalField(
        verbose_name="Transaction fee",
        max_digits=50,
        decimal_places=20,
    )

    fee_token_id = models.IntegerField()

    mined_at = models.DateTimeField(verbose_name='Mined at', auto_now_add=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:from={self.from_address}:to={self.to_address}:tx_hash={self.tx_hash}'
