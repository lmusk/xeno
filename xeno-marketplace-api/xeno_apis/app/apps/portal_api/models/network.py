from django.db import models


class Network(models.Model):
    class Meta:
        db_table = "networks"
        verbose_name = "Network"
        verbose_name_plural = "Network"

    id = models.AutoField(primary_key=True)

    chain_id = models.IntegerField()

    rpc_urls = models.CharField(
        verbose_name='Rpc urls',
        max_length=250,
    )

    block_explorer_urls = models.CharField(
        verbose_name='Block explorer urls',
        max_length=250,
    )

    chain_name = models.CharField(
        verbose_name='Chain name',
        max_length=100,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(
        verbose_name='Update Date',
        auto_now=True
    )

    def __str__(self):
        return str(self.id)
