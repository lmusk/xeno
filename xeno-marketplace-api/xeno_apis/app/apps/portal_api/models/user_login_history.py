from django.db import models
from apps.portal_api.models import User


class UserLoginHistory(models.Model):
    class Meta:
        db_table = 'user_login_histories'
        verbose_name = 'User Login Histories'

    id = models.BigAutoField(primary_key=True)

    user = models.ForeignKey(User, on_delete=models.PROTECT)

    ip_address = models.GenericIPAddressField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.created_at}_{self.user}"
