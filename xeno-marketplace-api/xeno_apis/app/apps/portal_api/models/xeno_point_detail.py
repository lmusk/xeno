from django.db import models
from apps.portal_api.models import User


class XenoPointDetail(models.Model):
    class Meta:
        db_table = 'xeno_point_details'
        verbose_name = 'Xeno Point Details'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(
        User,
        verbose_name='User',
        on_delete=models.PROTECT
    )

    amount = models.DecimalField(
        verbose_name='Amount',
        max_digits=50,
        decimal_places=20,
    )

    remain_amount = models.DecimalField(
        verbose_name='Remain Amount',
        max_digits=50,
        decimal_places=20,
    )

    expiration_date_at = models.DateTimeField(auto_now_add=True)

    expired = models.BooleanField()

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:User={self.user}:amount={self.amount}:remain_amount={self.remain_amount}:expiration_date_at={self.expiration_date_at}:expired={self.expired}'
