from django.db import models
from apps.portal_api.models import User, Token
from apps.portal_api.models.token_purchase import TokenPurchase


class UserTokenExpiration(models.Model):
    class Meta:
        db_table = 'user_token_expirations'
        verbose_name = 'user token expirations'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(
        User,
        verbose_name="User",
        on_delete=models.PROTECT
    )

    token_purchase = models.ForeignKey(
        TokenPurchase,
        verbose_name="TokenPurchase",
        on_delete=models.PROTECT
    )

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    remain_amount = models.DecimalField(
        verbose_name="Remain Amount",
        max_digits=50,
        decimal_places=20,
    )

    token = models.ForeignKey(
        Token,
        verbose_name="Token",
        on_delete=models.PROTECT
    )

    expiration_date = models.DateField(
        verbose_name='Expiration Date',
        null=True
    )

    expired = models.BooleanField(
        verbose_name='expired',
        default=False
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
