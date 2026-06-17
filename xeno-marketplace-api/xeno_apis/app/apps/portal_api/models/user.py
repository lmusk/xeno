import uuid
from django.db import models


class User(models.Model):
    class Meta:
        db_table = 'users'
        verbose_name = 'User'

    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE'
        INACTIVE = 'INACTIVE'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4)

    game_user_id = models.CharField(
        verbose_name="Game User ID",
        max_length=255,
        unique=True,
        null=True,
    )

    wallet_address = models.CharField(
        verbose_name="Wallet address",
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    email = models.EmailField(
        verbose_name="Email address",
        blank=True,
        null=True
    )

    password = models.CharField(
        verbose_name="Password",
        max_length=255,
        blank=True,
        null=True
    )

    name = models.CharField(
        verbose_name="User name",
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    login_enabled = models.BooleanField(verbose_name="Login enabled", default=True)

    withdraw_enabled = models.BooleanField(verbose_name="Withdrawals enabled", default=True)

    status = models.CharField(
        verbose_name="Status",
        choices=Status.choices,
        max_length=10,
    )

    gxe_partner = models.BooleanField(
        verbose_name="GXE Partner", default=False)

    country_code = models.CharField(max_length=3, null=True, blank=True)
    
    # auth_token = JWT { user_id: int, exp: int, nonce: uuid }
    auth_token = models.CharField(
        verbose_name="Auth Token",
        max_length=255,
        blank=True,
        null=True,
    )

    credit_valid_flag = models.BooleanField(verbose_name="Credit Card Validation", default=True)
    
    exhibit_control_flag = models.BooleanField(verbose_name="Exhibit Control Validation", default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def is_temp_user(self):
        return self.email is None and self.wallet_address

    def __str__(self):
        return f'{self.id.hex}:{self.wallet_address}:{self.email}'
