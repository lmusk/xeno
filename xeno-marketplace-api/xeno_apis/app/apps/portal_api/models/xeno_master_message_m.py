from django.db import models


class XenoMaster_MessageM(models.Model):
    class Meta:
        managed = False
        db_table = 'message_m'

    message_id = models.IntegerField(primary_key=True)
    search_key = models.TextField()  # 検索キー
    segment_id = models.IntegerField()  # セグメント
    text_jp = models.TextField()  # 日本語
    text_en = models.TextField()  # 英語
    text_ar = models.TextField()  # アラビア語
    text_ko = models.TextField()  # 韓国語
    text_ch = models.TextField()  # 中国語（繁体字）
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.message_id}:{self.search_key}'
