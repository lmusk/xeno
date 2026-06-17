from django.db import models


class AllowedSignupDomain(models.Model):
    class Meta:
        db_table = 'allowed_signup_domains'
        verbose_name = 'Allowed Signup Domains'

    id = models.AutoField(primary_key=True)

    domain = models.CharField(max_length=253, null=False)

    enabled = models.BooleanField(default=True)

    created_by = models.IntegerField(null=True)
    updated_by = models.IntegerField(null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:domain:enabled={self.enabled}'
