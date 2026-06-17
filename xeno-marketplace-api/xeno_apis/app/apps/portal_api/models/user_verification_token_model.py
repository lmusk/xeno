from django.db import models
from apps.portal_api.models import User


class UserVerificationToken(models.Model):
    class Meta:
        db_table = 'user_verification_tokens'
        verbose_name = 'User Verification Token'

    id = models.AutoField(primary_key=True)

    user = models.OneToOneField(
        User,
        verbose_name="User",
        on_delete=models.PROTECT,
    )

    # 認証コードは平文で保存
    verification_code = models.CharField(max_length=255)

    new_email = models.EmailField(null=True, blank=True)
    new_wallet_address = models.CharField(max_length=255, null=True, blank=True)

    expires_at = models.DateTimeField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.user}:{self.verification_code}'
