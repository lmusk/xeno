from django.db import models

from apps.portal_api.models.user import User
from apps.portal_api.models.ticket import Ticket
from apps.portal_api.models.nft_sale_package import NFTSalePackage


class TicketExchange(models.Model):
    class Meta:
        db_table = 'ticket_exchanges'
        verbose_name = 'Ticket Exchanges'

    class Status(models.TextChoices):
        PROCESSING = 'PROCESSING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'

    class Division(models.TextChoices):
        USED = 'USED'
        PURCHASE = 'PURCHASE'

    id = models.AutoField(primary_key=True)

    exchange_status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='PROCESSING'
    )

    exchange_division = models.CharField(
        choices=Division.choices,
        max_length=20
    )

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    ticket = models.ForeignKey(Ticket, on_delete=models.PROTECT)

    nft_sale_package = models.ForeignKey(
        NFTSalePackage, verbose_name="NFT Sale Package", on_delete=models.PROTECT)

    amount = models.IntegerField()

    balance = models.IntegerField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
