from django.db import models
from apps.portal_api.models import Token


class TokenPurchaseFee(models.Model):
    class Meta:
        db_table = "token_purchase_fees"
        verbose_name = "Token Purchase Fees"

    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE'
        INACTIVE = 'INACTIVE'

    id = models.AutoField(primary_key=True)

    purchase_fee = models.DecimalField(
        max_digits=20,
        decimal_places=5,
    )

    token = models.ForeignKey(
        Token, null=True, related_name='purchase_tokens', on_delete=models.PROTECT)

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='ACTIVE',
    )

    created_by = models.IntegerField(null=True)
    updated_by = models.IntegerField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:token={self.token}:fee={self.fee}'
