from django.db import models


class XenoMaster_WeaponFixPassiveM(models.Model):
    class Meta:
        managed = False
        db_table = 'weapon_fix_passive_m'

    weapon_fix_passive_id = models.IntegerField(primary_key=True)  # 参照
    weapon_id = models.IntegerField(null=True)  # 紐づく武器
    passive_id = models.IntegerField(null=True)  # パッシブId',
    passive_lv = models.IntegerField()  # パッシブのレベル
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.weapon_fix_passive_id}'
