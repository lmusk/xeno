from django.db import models
from apps.portal_api.models import Token


class TokenWithdrawalConstraint(models.Model):
    class Meta:
        db_table = 'token_withdrawal_constraints'
        verbose_name = 'Token Withdrawal Constraints'

    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE'
        INACTIVE = 'INACTIVE'

    id = models.AutoField(primary_key=True)

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    window_in_hour = models.IntegerField()

    accumulated_request_limit = models.IntegerField()

    accumulated_amount_limit = models.DecimalField(
        verbose_name="Accumulated amount limit",
        max_digits=50,
        decimal_places=20,
    )

    single_amount_limit = models.DecimalField(
        verbose_name="Single amount limit",
        max_digits=50,
        decimal_places=20,
    )

    approval_required_amount = models.DecimalField(
        verbose_name="Approval required amount",
        max_digits=50,
        decimal_places=20,
    )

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
