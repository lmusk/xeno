from django.db import models

from apps.portal_api.models import Token


class PointValue(models.Model):
    class Meta:
        db_table = 'point_values'
        verbose_name = 'Point Values Master'

    id = models.IntegerField(
        primary_key=True
    )

    token = models.ForeignKey(
        Token,
        on_delete=models.PROTECT
    )

    value = models.DecimalField(
        verbose_name="Value",
        max_digits=50,
        decimal_places=20
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
