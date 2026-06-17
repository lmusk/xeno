from django.db import models

class NFTWithdrawalMode(models.Model):
    class Meta:
        db_table = "nft_withdrawal_modes"
        verbose_name = "NFT Withdrawal Mode"
        verbose_name_plural = "NFT Withdrawal Mode"

    class Status(models.TextChoices):
            ACTIVE = 'ACTIVE'
            INACTIVE = 'INACTIVE'

    id = models.AutoField(primary_key=True)

    approval_required = models.BooleanField(default=False)

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='ACTIVE',
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.id)
