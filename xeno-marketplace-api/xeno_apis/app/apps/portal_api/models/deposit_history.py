from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import Token


class DepositHistory(models.Model):
    class Meta:
        db_table = 'deposit_histories'
        verbose_name = 'Deposit History'
        verbose_name_plural = 'Deposit Histories'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User,
                             verbose_name="ユーザー",
                             on_delete=models.PROTECT)

    token = models.ForeignKey(
        Token, verbose_name="Token", on_delete=models.PROTECT)

    amount = models.DecimalField(
        verbose_name="Amount",
        max_digits=50,
        decimal_places=20,
    )

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)

    def __str__(self):
        return self.id
