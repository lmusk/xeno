# 商品詳細テーブル
from django.db import models

from apps.portal_api.models.esw_nft import ESWNFT
from apps.portal_api.models.esw_nft_sale_package_content import ESWNFTSalePackageContent
from apps.portal_api.models.esw_nft_sale_in_app_purchase_history import ESWNFTSaleInAppPurchaseHistory
from apps.portal_api.models.esw_ticket_exchange import ESWTicketExchange
from apps.portal_api.models import NFTType


class ESWNFTSalePurchaseContent(models.Model):
    class Meta:
        db_table = 'esw_nft_sale_purchase_contents'
        verbose_name = 'ESW NFT Sale Purchase Contents'
        verbose_name_plural = 'ESW NFT Sale Purchase Contents'

    class Division(models.TextChoices):
        PURCHASES_PACK = 'PURCHASES_PACK'
        TICKET_EXCHANGE = 'TICKET_EXCHANGE'

    id = models.AutoField(primary_key=True)

    purchases_division = models.CharField(
        choices=Division.choices,
        max_length=20,
    )

    esw_nft_sale_in_app_purchase_history = models.ForeignKey(
        ESWNFTSaleInAppPurchaseHistory, verbose_name="ESW NFT Sale in app Purchase Histories", on_delete=models.PROTECT, null=True)

    esw_ticket_exchange = models.ForeignKey(
        ESWTicketExchange, verbose_name="ESW Ticket Exchanges", on_delete=models.PROTECT, null=True)
    
    esw_nft = models.ForeignKey(
        ESWNFT, verbose_name="ESW NFT", on_delete=models.PROTECT, null=True)

    esw_nft_sale_package_content = models.ForeignKey(
        ESWNFTSalePackageContent, verbose_name="ESW NFT Sale Package Contents", on_delete=models.PROTECT)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
