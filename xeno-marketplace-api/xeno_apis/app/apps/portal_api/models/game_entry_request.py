from django.db import models

from apps.portal_api.models import User


class GameEntryRequest(models.Model):
    class Meta:
        db_table = 'game_entry_requests'
        verbose_name = 'Game Entry Requests'

    class Platform(models.TextChoices):
        IOS = 'IOS'
        ANDROID = 'ANDROID'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    platform = models.CharField(
        choices=Platform.choices,
        max_length=10,
    )

    email = models.EmailField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.id}:user={self.user}:platform={self.platform}:email={self.email}'
