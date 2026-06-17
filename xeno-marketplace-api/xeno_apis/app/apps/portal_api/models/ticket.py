from django.db import models


class Ticket(models.Model):
    class Meta:
        db_table = 'tickets'
        verbose_name = 'Ticket Master'

    class Code(models.TextChoices):
        HIKARU = 'HIKARU'

    id = models.IntegerField(
        primary_key=True,
        verbose_name="Ticket ID"
    )

    ticket_code = models.CharField(
        unique=True,
        verbose_name="Ticket Code",
        max_length=20
    )

    name = models.CharField(
        verbose_name="Ticket Name",
        max_length=100,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}'
