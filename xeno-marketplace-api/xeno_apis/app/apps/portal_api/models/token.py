from django.db import models


class Token(models.Model):
    class Meta:
        db_table = 'tokens'
        verbose_name = 'Token Master'

    class Code(models.TextChoices):
        GXE = 'GXE'
        UXE = 'UXE'
        BUSD = 'BUSD'
        EPOp = 'EPOp'
        USDT = 'USDT'
        TICKET = 'TICKET'

    id = models.IntegerField(
        primary_key=True,
        verbose_name="Token ID"
    )

    token_code = models.CharField(
        unique=True,
        verbose_name="Token Code",
        max_length=20
    )

    name = models.CharField(
        verbose_name="Token Name",
        max_length=100,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.token_code}'
