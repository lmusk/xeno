from django.db import models


class DepositStatus(models.Model):
    class Meta:
        db_table = 'deposit_statuses'
        verbose_name = verbose_name_plural = 'Deposit Status'

    id = models.CharField(
        primary_key=True,
        verbose_name="Deposit Status",
        max_length=20
    )

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)

    def __str__(self):
        return f'{self.id}'
