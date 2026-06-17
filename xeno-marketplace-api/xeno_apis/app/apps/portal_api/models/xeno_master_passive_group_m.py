from django.db import models


class XenoMaster_PassiveGroupM(models.Model):
    class Meta:
        managed = False
        db_table = 'passive_group_m'

    passive_group_id = models.IntegerField(primary_key=True)
    group_id = models.IntegerField()
    passive_id = models.IntegerField()  # 参照
    level = models.IntegerField()  # パッシブレベル
    lot = models.IntegerField()  # レット
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.passive_group_id}:group_id={self.group_id}:passive_id={self.passive_id}'
