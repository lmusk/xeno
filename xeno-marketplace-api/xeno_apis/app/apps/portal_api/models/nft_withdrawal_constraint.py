from django.db import models


class NFTWithdrawalConstraint(models.Model):
    class Meta:
        db_table = "nft_withdrawal_constraints"
        verbose_name = "NFT Withdrawal Constraint"

    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE'
        INACTIVE = 'INACTIVE'

    id = models.AutoField(primary_key=True)

    window_in_hour = models.IntegerField()

    accumulated_request_limit = models.IntegerField()

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='ACTIVE',
    )

    created_by = models.IntegerField()
    updated_by = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return str(self.id)
