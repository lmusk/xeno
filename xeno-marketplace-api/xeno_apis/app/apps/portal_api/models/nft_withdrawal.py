from django.db import models
from apps.portal_api.models import User, Token, NFT
from apps.portal_api.models import NFTWithdrawalFee


class NFTWithdrawal(models.Model):
    class Meta:
        db_table = 'nft_withdrawals'
        verbose_name = 'NFT Withdrawals'

    class Status(models.TextChoices):
        APPROVE = 'APPROVE'
        PROCESSING = 'PROCESSING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'
        REJECT = 'REJECT'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    nft = models.ForeignKey(NFT, on_delete=models.PROTECT)

    fee_token = models.ForeignKey(Token, on_delete=models.PROTECT, null=True)

    withdraw_fee = models.DecimalField(
        verbose_name="Withdraw Fee",
        max_digits=50,
        decimal_places=20,
    )

    nft_withdrawal_fee = models.ForeignKey(
        NFTWithdrawalFee,
        verbose_name="NFT Withdrawal Fee",
        on_delete=models.PROTECT,
        null=True
    )

    withdraw_status = models.CharField(
        choices=Status.choices,
        max_length=20,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:nft={self.nft}:withdraw_status={self.withdraw_status}'
