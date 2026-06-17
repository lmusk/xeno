from django.db import models
from apps.portal_api.models import NFT


class NFTArt(models.Model):
    class Meta:
        db_table = "nft_arts"
        verbose_name = "NFT Art"

    class Rarity(models.TextChoices):
        NORMAL = 'NORMAL'
        RARE = 'RARE'

    id = models.AutoField(primary_key=True)

    nft = models.OneToOneField(NFT, on_delete=models.PROTECT)

    head_color = models.CharField(max_length=30)

    eye_color = models.CharField(max_length=30)

    face_color = models.CharField(max_length=30)

    rarity = models.CharField(choices=Rarity.choices, max_length=10)

    created_at = models.DateTimeField(auto_now_add=True)

    udpated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.id}:{self.nft}:{self.head_color}:{self.eye_color}:{self.face_color}:{self.rarity}'
