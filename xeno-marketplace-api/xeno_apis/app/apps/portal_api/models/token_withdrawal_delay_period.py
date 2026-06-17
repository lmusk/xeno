from django.db import models


class TokenWithdrawalDelayPeriod(models.Model):
    class Meta:
        db_table = 'token_withdrawal_delay_period'
        verbose_name = 'token withdrawal delay period'
        verbose_name_plural = 'token withdrawal delay period'

    id = models.AutoField(primary_key=True)

    delay_years = models.IntegerField(null=True, blank=True)
    delay_months = models.IntegerField(null=True, blank=True)
    delay_days = models.IntegerField(null=True, blank=True)
    delay_hours = models.IntegerField(null=True, blank=True)
    delay_minutes = models.IntegerField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return str(self.id)
