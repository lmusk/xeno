from django.db import models
import uuid


class APIKey(models.Model):
    class Meta:
        db_table = 'api_keys'
        verbose_name = 'API Keys'
    
    class Role(models.IntegerChoices):
        READ_ONLY = 1
        READ_WRITE = 2

    id = models.AutoField(primary_key=True)

    key = models.UUIDField(unique=True, default=uuid.uuid4)

    description = models.CharField(max_length=255, blank=True, null=True)

    role = models.IntegerField(
        choices=Role.choices,
    )

    enabled = models.BooleanField()

    created_at = models.DateTimeField(
        verbose_name='Registration Date',
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        verbose_name='Update Date',
        auto_now=True
    )

    def __str__(self):
        return f'{self.id}:{self.key}:role={self.role}:enabled={self.enabled}:{self.description}'
