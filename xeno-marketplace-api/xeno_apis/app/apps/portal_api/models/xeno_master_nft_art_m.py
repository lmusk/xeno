from django.db import models


class XenoMaster_NFTArtM(models.Model):
    class Meta:
        managed = False
        db_table = 'nft_art_m'

    nft_art_id = models.IntegerField(primary_key=True)
    name = models.TextField()
    rarity = models.IntegerField()
    head = models.IntegerField()
    eye = models.IntegerField()
    face = models.IntegerField()
    limited = models.IntegerField()
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.nft_art_id}:{self.name}'
