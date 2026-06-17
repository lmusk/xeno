# チケットバランステーブル
from django.db import models
from apps.portal_api.models import User, ESWTicket


class ESWTicketUserBalance(models.Model):
    class Meta:
        db_table = 'esw_ticket_user_balances'
        verbose_name = 'ESW Ticket User Balances'

    id = models.AutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    esw_ticket = models.ForeignKey(ESWTicket, on_delete=models.PROTECT)

    balance = models.IntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'