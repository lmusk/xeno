from django.db import models
from apps.portal_api.models import NFTWithdrawal, Token, Network


class NFTWithdrawalNetwork(models.Model):
    class Meta:
        db_table = 'nft_withdrawal_networks'
        verbose_name = 'NFT Withdrawal Networks'

    id = models.BigAutoField(primary_key=True)

    nft_withdrawal = models.ForeignKey(NFTWithdrawal, on_delete=models.PROTECT)

    network = models.ForeignKey(Network, on_delete=models.PROTECT)

    from_address = models.CharField(verbose_name="From", max_length=250)

    to_address = models.CharField(verbose_name="To", max_length=250)

    tx_hash = models.CharField(verbose_name="TX Hash", max_length=250)

    transaction_fee = models.DecimalField(
        verbose_name="Transaction fee",
        max_digits=50,
        decimal_places=20,
    )

    fee_token = models.ForeignKey(Token, on_delete=models.PROTECT, null=True)

    mined_at = models.DateTimeField(verbose_name='Mined at', auto_now_add=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.id}'
