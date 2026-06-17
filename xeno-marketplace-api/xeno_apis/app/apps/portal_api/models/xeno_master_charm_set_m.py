from django.db import models


class XenoMaster_CharmSetM(models.Model):
    class Meta:
        managed = False
        db_table = 'charm_set_m'

    charm_set_id = models.IntegerField(primary_key=True)  # 参照
    name_jp = models.TextField()  # 名前
    name_en = models.TextField()  # 名前
    name_key = models.TextField() # 言語キー
    one_set_passive_id = models.IntegerField(null=True)  # パッシブのID
    two_set_passive_id = models.IntegerField(null=True)  # パッシブのID
    three_set_passive_id = models.IntegerField(null=True)  # パッシブのID',
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.charm_set_id}:{self.name_jp}'
