from django.db import models
from apps.portal_api.models.token_purchase import TokenPurchase


class TokenPurchaseCredit(models.Model):
    class Meta:
        db_table = 'token_purchase_credits'
        verbose_name = 'Token purchases credits'

    id = models.BigAutoField(primary_key=True)

    token_purchase = models.ForeignKey(
        TokenPurchase,
        verbose_name="TokenPurchase",
        on_delete=models.PROTECT
    )

    payment_service = models.CharField(
        verbose_name="Payment service",
        max_length=100,
    )

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    transaction_id = models.CharField(
        unique=True,
        verbose_name="Transaction ID",
        max_length=100,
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
        return f'{self.id}:{self.token_purchase}:{self.amount}'
