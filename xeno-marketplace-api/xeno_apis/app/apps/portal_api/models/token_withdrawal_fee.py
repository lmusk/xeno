from django.db import models
from apps.portal_api.models import Token, Network


class TokenWithdrawalFee(models.Model):
    class Meta:
        db_table = "token_withdrawal_fees"
        verbose_name = "Token withdrawal fees"

    class FeeType(models.TextChoices):
        PERCENTAGE = 'PERCENTAGE'
        FIXED_VALUE = 'FIXED_VALUE'

    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE'
        INACTIVE = 'INACTIVE'

    id = models.AutoField(primary_key=True)

    network = models.ForeignKey(Network, on_delete=models.PROTECT)

    fee_type = models.CharField(
        choices=FeeType.choices,
        max_length=25,
    )

    value = models.DecimalField(
        max_digits=20,
        decimal_places=5,
    )

    additional_fixed_value = models.DecimalField(
        max_digits=20,
        decimal_places=5,
    )

    token = models.ForeignKey(
        Token, related_name='token_withdrawal_fee_tokens', on_delete=models.PROTECT)

    fee_token = models.ForeignKey(
        Token, related_name='token_withdrawal_fee_fee_tokens', null=True, on_delete=models.PROTECT)

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='ACTIVE',
    )

    created_by = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.id)
