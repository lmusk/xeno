from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token


class Cashflow(models.Model):
    class Meta:
        db_table = 'cashflows'
        verbose_name = 'Cashflow'

    class Side(models.TextChoices):
        IN = 'IN'
        OUT = 'OUT'

    class Type(models.TextChoices):
        DEPOSIT = 'DEPOSIT'
        WITHDRAW = 'WITHDRAW'
        EARN = 'EARN'
        GAME_CHARGE = 'GAME_CHARGE'
        USED = 'USED'
        PURCHASE = 'PURCHASE'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    side = models.CharField(
        choices=Side.choices,
        max_length=10,
    )

    type = models.CharField(
        choices=Type.choices,
        max_length=20,
    )

    amount = models.DecimalField(
        max_digits=50,
        decimal_places=20
    )

    balance = models.DecimalField(
        max_digits=50,
        decimal_places=20
    )

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:user={self.user}:{self.side}:{self.type}:toke={self.token}:amount={self.amount}:balance={self.balance}'
