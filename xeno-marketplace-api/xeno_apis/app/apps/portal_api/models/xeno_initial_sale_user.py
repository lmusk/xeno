from django.db import models


class XenoInitialSale_User(models.Model):
    class Meta:
        managed = False
        db_table = 'users'
        verbose_name = 'Xeno Initial Sale Users'

    id = models.IntegerField(primary_key=True)
    email = models.EmailField(unique=True, null=True)
    wallet_address = models.CharField(max_length=50, unique=True)
    password = models.CharField(max_length=255, null=True)
    token_validate = models.CharField(max_length=10, null=True)
    signature = models.CharField(max_length=255, null=True)
    status = models.BooleanField()
    vip_member = models.BooleanField()
    created_at = models.DateTimeField()
    updated_at = models.DateTimeField()

    def __str__(self):
        return f'{self.id}:{self.wallet_address}:{self.email}'
