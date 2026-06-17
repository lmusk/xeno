from django.db import models
from apps.portal_api.models import User


class NFTDeposit(models.Model):
    class Meta:
        db_table = 'nft_deposits'
        verbose_name = 'NFT Deposits'

    class Division(models.TextChoices):
        DEPOSIT = 'DEPOSIT'
        EARN = 'EARN'
        GAME_CHARGE = 'GAME_CHARGE'

    class Status(models.TextChoices):
        PENDING = 'PENDING'
        CONFIRMING = 'CONFIRMING'
        SUCCESS = 'SUCCESS'
        FAILURE = 'FAILURE'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(
        User,
        # related_name='nft_deposits',
        on_delete=models.PROTECT
    )

    nft_token_id = models.BigIntegerField()

    deposit_division = models.CharField(
        choices=Division.choices,
        max_length=20,
    )

    deposit_status = models.CharField(
        choices=Status.choices,
        max_length=20,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:user={self.user}:nft_token_id:{self.nft_token_id}:{self.deposit_division}:{self.deposit_status}'
