from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token


class TokenPurchase(models.Model):
    class Meta:
        db_table = 'token_purchases'
        verbose_name = 'Token purchases'

    class Status(models.TextChoices):
        PENDING = 'PENDING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'

    class PaymentMethod(models.TextChoices):
        CRYPTO = 'CRYPTO'
        CREDIT = 'CREDIT'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(
        User,
        verbose_name="User",
        on_delete=models.PROTECT
    )

    token = models.ForeignKey(
        Token,
        verbose_name="Token",
        on_delete=models.PROTECT
    )

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    convert_rate = models.DecimalField(
        verbose_name="Convert rate",
        max_digits=50,
        decimal_places=20,
        null=True
    )

    payment_method = models.CharField(
        choices=PaymentMethod.choices,
        max_length=15,
        default='CREDIT'
    )

    purchase_status = models.CharField(
        choices=Status.choices,
        max_length=15,
    )

    created_at = models.DateTimeField(
        verbose_name='Registration Date',
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        verbose_name='Update Date',
        auto_now=True
    )

    def __str__(self):
        return f'{self.id}:{self.user}:{self.token}:{self.amount}'
