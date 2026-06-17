from django.db import models
from apps.portal_api.models import User


class UserHistory(models.Model):
    class Meta:
        db_table = 'user_histories'
        verbose_name = 'User table update histories'

    id = models.BigAutoField(primary_key=True)

    user_id = models.UUIDField()

    game_user_id = models.CharField(
        verbose_name="Game User ID", max_length=255, null=True)

    wallet_address = models.CharField(null=True, max_length=255)

    email = models.EmailField(null=True)

    password = models.CharField(max_length=255, null=True)

    name = models.CharField(null=True, max_length=255)

    login_enabled = models.BooleanField()

    withdraw_enabled = models.BooleanField()

    status = models.CharField(choices=User.Status.choices, max_length=10)

    gxe_partner = models.BooleanField()

    country_code = models.CharField(max_length=3, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def set_user(self, user: User):
        self.user_id = user.id
        self.game_user_id = user.game_user_id
        self.wallet_address = user.wallet_address
        self.email = user.email
        self.password = user.password
        self.name = user.name
        self.login_enabled = user.login_enabled
        self.withdraw_enabled = user.withdraw_enabled
        self.gxe_partner = user.gxe_partner
        self.country_code = user.country_code
        self.status = user.status

    @classmethod
    def create(cls, user: User):
        instance = cls()
        instance.set_user(user)
        instance.save()
        return instance

    def __str__(self):
        return f'{self.id}:{self.created_at}:{self.user_id.hex}'
