from django.db import models


class XenoMaster_PassiveEffM(models.Model):
    class Meta:
        managed = False
        db_table = 'passive_eff_m'

    passive_eff_id = models.IntegerField(primary_key=True)  # 参照
    bind_passive_id = models.IntegerField()  # 紐づくパッシブID
    level = models.IntegerField()  # レベル
    eff_index = models.IntegerField()  # 効果Id複合的な効果が無い今は要らん
    buff_id = models.IntegerField()  # バフId
    # バフの強度BuffId名の尻の括弧内によって入れる値が変わる(％) → 割合を1000倍した数値(値) → 直の値括弧無し→入れなくていい
    buff_strength = models.IntegerField()
    buff_turn = models.IntegerField()  # ターン数0で消えない
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.passive_eff_id}'
