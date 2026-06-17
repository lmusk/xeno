from django.db import models


class CompanyWallet(models.Model):
    class Meta:
        db_table = 'company_wallets'
        verbose_name = 'Company Wallet'

    class Division(models.TextChoices):
        GCOIN_PURCHASE = 'GCOIN_PURCHASE'
        UCOIN_PURCHASE = 'UCOIN_PURCHASE'
        POINT_PURCHASE = 'POINT_PURCHASE'
        NFT_DEPOSIT = 'NFT_DEPOSIT'
        NFT_SELLER_PAYMENT = 'NFT_SELLER_PAYMENT'
        TOKEN_WITHDRAW = 'TOKEN_WITHDRAW'

    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE'
        INACTIVE = 'INACTIVE'

    id = models.IntegerField(
        primary_key=True,
        verbose_name="company wallet ID"
    )

    wallet_address = models.CharField(
        verbose_name="Wallet address",
        max_length=250,
    )

    division = models.CharField(
        unique=True,
        choices=Division.choices,
        max_length=100,
        default='TOKEN_DEPOSIT',
    )

    status = models.CharField(
        choices=Status.choices,
        max_length=15,
        default='ACTIVE'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.wallet_address}'
