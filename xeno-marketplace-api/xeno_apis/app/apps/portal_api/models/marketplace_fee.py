from django.db import models


class MarketplaceFee(models.Model):
    class Meta:
        db_table = "marketplace_fees"
        verbose_name = "Marketplace fee"
        verbose_name_plural = "Marketplace fee"

    class Status(models.TextChoices):
            ACTIVE = 'ACTIVE'
            INACTIVE = 'INACTIVE'

    id = models.BigAutoField(primary_key=True)

    royalities = models.DecimalField(
        verbose_name="Value",
        max_digits=5,
        decimal_places=2,
    )

    trade_fee = models.DecimalField(
        verbose_name="Trade Fee",
        max_digits=5,
        decimal_places=2,
    )

    status = models.CharField(
        choices=Status.choices,
        max_length=20,
        default='ACTIVE',
    )

    created_by = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.id)
