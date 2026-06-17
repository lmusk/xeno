from django.db import models
from apps.portal_api.models import Token, User


class PurchasePointHistory(models.Model):
    class Meta:
        db_table = 'purchase_point_histories'
        verbose_name = 'Purchase point histories'

    class Status(models.TextChoices):
        REGISTER = 'REGISTER'
        PAYMENT_PROCESSING = 'PAYMENT_PROCESSING'
        PAID = 'PAID'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    order_id = models.CharField(max_length=255)

    access_id = models.CharField(max_length=255)

    token = models.ForeignKey(Token, on_delete=models.PROTECT)

    point = models.DecimalField(
        verbose_name="point",
        max_digits=50,
        decimal_places=20
    )

    amount = models.IntegerField()  # YEN

    succeeded_uri = models.URLField(null=True, blank=True)

    failed_uri = models.URLField(null=True, blank=True)

    status = models.CharField(choices=Status.choices, max_length=20)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.id}'
