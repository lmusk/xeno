from django.db import models
from apps.portal_api.models import NFTDeposit, Network, Token


class NFTDepositNetwork(models.Model):
    class Meta:
        db_table = 'nft_deposit_networks'
        verbose_name = 'NFT Deposit Networks'

    id = models.BigAutoField(primary_key=True)

    nft_deposit = models.ForeignKey(NFTDeposit, on_delete=models.PROTECT)

    network = models.ForeignKey(
        Network, verbose_name="Network", on_delete=models.PROTECT)

    from_address = models.CharField(verbose_name="From Address", max_length=250)

    to_address = models.CharField(verbose_name="To Address", max_length=250)

    tx_hash = models.CharField(verbose_name="TX Hash", max_length=250)

    fee_token = models.ForeignKey(Token, on_delete=models.PROTECT)

    transaction_fee = models.DecimalField(
        verbose_name="Transaction Fee",
        max_digits=50,
        decimal_places=20,
    )

    mined_at = models.DateTimeField(auto_now_add=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
