from django.db import models


class UserLoginVerificationToken(models.Model):
    class Meta:
        db_table = 'user_login_verification_tokens'
        verbose_name = 'User Login Verification Token'

    id = models.BigAutoField(primary_key=True)

    email = models.EmailField(max_length=255, unique=True, null=True, blank=True)
    wallet_address = models.CharField(max_length=255, unique=True, null=True, blank=True)

    # 認証コードは平文で保存
    verification_code = models.CharField(max_length=16)

    expires_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:email={self.email}:wallet_address={self.wallet_address}:{self.verification_code}'
