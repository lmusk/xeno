from django.db import models
from apps.portal_api.models import UserTokenExpiration, Token, TokenWithdrawal


class TokenWithdrawalUse(models.Model):
    class Meta:
        db_table = 'token_withdrawal_uses'
        verbose_name = 'Token withdrawal uses'

    id = models.BigAutoField(primary_key=True)

    token_withdrawal = models.ForeignKey(
        TokenWithdrawal, on_delete=models.PROTECT)

    user_token_expiration = models.ForeignKey(
        UserTokenExpiration, on_delete=models.PROTECT, null=True)

    credit_card_buy_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    crypto_buy_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    earn_bonus_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    earn_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    ios_charge_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    android_charge_amount = models.DecimalField(
        max_digits=50, decimal_places=20, default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def balance(self):
        return (self.credit_card_buy_amount +
                self.crypto_buy_amount +
                self.ios_charge_amount +
                self.android_charge_amount +
                self.earn_bonus_amount +
                self.earn_amount)

    def __str__(self):
        return f'{self.id}:{self.token_withdrawal}:{self.balance}'
