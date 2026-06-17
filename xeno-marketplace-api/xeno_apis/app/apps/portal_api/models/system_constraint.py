from django.db import models


class SystemConstraint(models.Model):
    class Meta:
        db_table = "system_constraints"
        verbose_name = "System Constraints"

    class Key(models.TextChoices):
        TOKEN_WITHDRAWAL = 'TOKEN_WITHDRAWAL'
        NFT_WITHDRAWAL = 'NFT_WITHDRAWAL'
        MAKETPLACE = 'MAKETPLACE'
        TOKEN_APPROVAL_MODE = 'TOKEN_APPROVAL_MODE'

    id = models.AutoField(primary_key=True)

    key = models.CharField(
        choices=Key.choices,
        max_length=30,
        unique=True,
    )

    value = models.CharField(
        max_length=255
    )

    created_by = models.IntegerField(null=True)
    updated_by = models.IntegerField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    udpated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.key}={self.value}'
