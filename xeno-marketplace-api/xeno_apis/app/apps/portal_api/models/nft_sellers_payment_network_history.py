from django.db import models
from apps.portal_api.models.nft_sellers_payment_network import NFTSellersPaymentNetwork

class NFTSellersPaymentNetworkHistory(models.Model):
    class Meta:
        db_table = 'nft_seller_payment_networks_histories'
        verbose_name = 'NFT Sellers Payment Networks Histories'
    
    nft_seller_payment_network = models.ForeignKey(
        NFTSellersPaymentNetwork, related_name='history', on_delete=models.CASCADE)
        
    class Status(models.TextChoices):
        PENDING = 'PENDING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'
        
    status = models.CharField(
        choices=Status.choices,
        max_length=20,
    )

    tx_hash = models.CharField(verbose_name="TX Hash", max_length=250, blank=True, null=True)
    from_address = models.CharField(verbose_name="From", max_length=250)
    to_address = models.CharField(verbose_name="To", max_length=250)
    transaction_fee = models.DecimalField(
        verbose_name="Transaction fee",
        max_digits=50,
        decimal_places=20,
        null=True,
        blank=True
    )

    changed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'History for {self.nft_seller_payment_network.id}: Status={self.status}, Changed at={self.changed_at}'
