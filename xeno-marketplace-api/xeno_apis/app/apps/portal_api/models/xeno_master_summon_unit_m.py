from django.db import models


class XenoMaster_SummonUnitM(models.Model):
    class Meta:
        managed = False
        db_table = 'summon_unit_m'

    summon_unit_id = models.IntegerField(primary_key=True)  # 参照
    unit_id = models.IntegerField()  # 召喚されるユニット
    passive_id = models.IntegerField()  # 召喚時に付与されるパッシブ
    active_skillI_id = models.IntegerField()  # 召喚された場合に行動時に起動するスキルId
    spawn_timeline_name = models.TextField()  # タイムライン名
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.summon_unit_id}'
