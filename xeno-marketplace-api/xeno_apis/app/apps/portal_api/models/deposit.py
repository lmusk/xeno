from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import DepositStatus
from apps.portal_api.models import Token


class Deposit(models.Model):
    class Meta:
        db_table = 'deposits'
        verbose_name = 'Deposit'

    id = models.AutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    amount = models.DecimalField(
        max_digits=50,
        decimal_places=20,
    )

    deposit_status = models.ForeignKey(DepositStatus, on_delete=models.PROTECT)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:User={self.user}:token={self.token}:amount={self.amount}'
