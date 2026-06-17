from django.db import models


class XenoMaster_UnitLevelGrowthM(models.Model):
    class Meta:
        managed = False
        db_table = 'unit_level_growth_m'

    unit_level_growth_id = models.IntegerField(primary_key=True)
    group_id = models.IntegerField()  # グループID
    level = models.IntegerField()  # レベル
    hp = models.IntegerField()  # 体力
    atk = models.IntegerField()  # 攻撃力
    cost_item_id = models.IntegerField()  # 消費コストのアイテムId（基本Gold）
    cost = models.IntegerField()  # 消費コスト
    use_item_id = models.IntegerField()  # 消費アイテム
    use_item_num = models.IntegerField()  # 消費個数
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.unit_level_growth_id}'
