from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token
from apps.portal_api.models import TokenWithdrawalFee


class TokenWithdrawal(models.Model):
    class Meta:
        db_table = 'token_withdrawals'
        verbose_name = 'Token Withdrawals'

    class Division(models.TextChoices):
        WITHDRAW = 'WITHDRAW'
        USED = 'USED'

    class Status(models.TextChoices):
        APPROVING = 'APPROVING'
        PROCESSING = 'PROCESSING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'
        REJECT = 'REJECT'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    withdraw_fee = models.DecimalField(
        verbose_name="Fee",
        max_digits=50,
        decimal_places=20,
    )

    withdrawal_fee = models.ForeignKey(
        TokenWithdrawalFee,
        verbose_name="TokenWithdrawal Fee",
        on_delete=models.PROTECT,
        null=True
    )

    convert_rate = models.DecimalField(
        max_digits=50,
        decimal_places=20,
        null=True
    )

    withdraw_division = models.CharField(
        choices=Division.choices,
        max_length=20,
        default='WITHDRAW'
    )

    withdraw_status = models.CharField(
        choices=Status.choices,
        max_length=20,
    )

    failure_reason = models.TextField(
        verbose_name='Failure reason',
        default=''
    )

    approval_required = models.BooleanField(default=False)

    approval_required_reason = models.CharField(
        verbose_name='Approval required reason',
        max_length=100,
        default=''
    )

    platform_id = models.IntegerField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:user={self.user}:token={self.token}:amount={self.amount}'
