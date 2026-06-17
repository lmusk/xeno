from django.db import models


class XenoMaster_PassiveM(models.Model):
    class Meta:
        managed = False
        db_table = 'passive_m'

    passive_id = models.IntegerField(primary_key=True)
    kind = models.IntegerField()  # パッシブの処理種別
    name_jp = models.TextField()  # 名前
    name_en = models.TextField()  # 名前
    name_key = models.TextField() # 言語キー
    icon_name = models.TextField()  # アイコン
    description_jp = models.TextField()  # 説明
    description_en = models.TextField()  # 説明
    description_key = models.TextField()  # 説明
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.passive_id}'
