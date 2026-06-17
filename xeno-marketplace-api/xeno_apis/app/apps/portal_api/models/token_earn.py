from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token


class TokenEarn(models.Model):
    class Meta:
        db_table = 'token_earns'
        verbose_name = 'Token Earns'

    class Division(models.TextChoices):
        EARN = 'EARN'
        EARN_BONUS = 'EARN_BONUS'
        GAME_CHARGE = 'GAME_CHARGE'
        PURCHASE = 'PURCHASE'

    class Status(models.TextChoices):
        SUCCESS = 'SUCCESS'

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

    earn_division = models.CharField(
        choices=Division.choices,
        max_length=15,
    )

    earn_status = models.CharField(
        choices=Status.choices,
        max_length=15,
        default='SUCCESS'
    )

    platform_id = models.IntegerField(null=True)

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
