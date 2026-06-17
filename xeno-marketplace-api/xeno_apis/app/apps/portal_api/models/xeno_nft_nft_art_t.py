from django.db import models


class XenoNFT_NFTArtT(models.Model):
    class Meta:
        managed = False
        db_table = 'nft_art_t'

    nft_art_id = models.BigIntegerField(primary_key=True)
    serial_id = models.CharField(max_length=128, unique=True)
    status = models.IntegerField()
    art_id = models.IntegerField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.nft_art_id}:{self.serial_id}'
