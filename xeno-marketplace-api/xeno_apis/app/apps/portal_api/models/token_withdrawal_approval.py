from django.db import models
from apps.portal_api.models import TokenWithdrawal


class TokenWithdrawApproval(models.Model):
    class Meta:
        db_table = 'token_withdrawal_approvals'
        verbose_name = 'Token Withdraws Approval'
        verbose_name_plural = 'Token Withdraws Approval'

    id = models.BigAutoField(primary_key=True)

    token_withdrawal = models.ForeignKey(
        TokenWithdrawal, verbose_name="TokenWithdraw", on_delete=models.CASCADE)

    confirmed_at = models.DateTimeField(
        verbose_name='Confirmed at', auto_now_add=True)

    remark = models.CharField(verbose_name="From", max_length=255, unique=True)

    admin_id = models.IntegerField()

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)
    updated_at = models.DateTimeField(verbose_name='更新日時', auto_now=True)

    def __str__(self):
        return f'{self.id}'
