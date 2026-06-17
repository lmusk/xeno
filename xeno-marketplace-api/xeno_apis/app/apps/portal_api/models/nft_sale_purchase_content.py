from django.db import models

from apps.portal_api.models.nft_sale_package_content import NFTSalePackageContent
from apps.portal_api.models.nft_sale_in_app_purchase_history import NFTSaleInAppPurchaseHistory
from apps.portal_api.models.ticket_exchange import TicketExchange
from apps.portal_api.models import User, NFT, NFTType


class NFTSalePurchaseContent(models.Model):
    class Meta:
        db_table = 'nft_sale_purchase_contents'
        verbose_name = 'NFT Sale Purchase Contents'
        verbose_name_plural = 'NFT Sale Purchase Contents'

    class Division(models.TextChoices):
        PURCHASES_PACK = 'PURCHASES_PACK'
        TICKET_EXCHANGE = 'TICKET_EXCHANGE'

    id = models.AutoField(primary_key=True)

    purchases_division = models.CharField(
        choices=Division.choices,
        max_length=20,
    )

    nft_sale_in_app_purchase_history = models.ForeignKey(
        NFTSaleInAppPurchaseHistory, verbose_name="NFT Sale in app Purchase Histories", on_delete=models.PROTECT, null=True)

    ticket_exchange = models.ForeignKey(
        TicketExchange, verbose_name="Ticket Exchanges", on_delete=models.PROTECT, null=True)

    nft_type = models.ForeignKey(
        NFTType,
        verbose_name='NFT Type',
        on_delete=models.PROTECT,
        null=True #途中改修のため、設定。
    )

    reference_id = models.IntegerField(
        verbose_name='Game xeno_master tables reference id',
        null=True
    )

    nft_sale_package_content = models.ForeignKey(
        NFTSalePackageContent, verbose_name="NFT Sale Package Contents", on_delete=models.PROTECT)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
