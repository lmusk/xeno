from django.db import models


class XenoNFT_NFTWeaponT(models.Model):
    class Meta:
        managed = False
        db_table = 'nft_weapon_t'

    nft_weapon_id = models.BigIntegerField(primary_key=True)
    serial_id = models.CharField(max_length=128, unique=True)
    status = models.IntegerField()
    weapon_id = models.IntegerField()
    rarity = models.IntegerField()
    level = models.IntegerField()
    param_path = models.TextField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.nft_weapon_id}:{self.serial_id}'
