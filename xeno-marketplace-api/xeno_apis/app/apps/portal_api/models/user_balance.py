from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token


class UserBalance(models.Model):
    class Meta:
        db_table = 'user_balances'
        verbose_name = 'User Balance'
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'token'],
                name='user_token_unique',
            ),
        ]

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(
        User,
        related_name='balances',
        on_delete=models.PROTECT
    )

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    credit_card_buy_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    crypto_buy_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    ios_charge_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    android_charge_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    earn_bonus_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    earn_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def balance(self):
        return (self.credit_card_buy_amount +
                self.crypto_buy_amount +
                self.ios_charge_amount +
                self.android_charge_amount +
                self.earn_bonus_amount +
                self.earn_amount)

    def __str__(self):
        return f'{self.id}:{self.user}:{self.token.token_code}:balance={self.balance}'
