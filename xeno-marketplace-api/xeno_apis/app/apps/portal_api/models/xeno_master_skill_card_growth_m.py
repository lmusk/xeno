from django.db import models


class XenoMaster_SkillCardGrowthM(models.Model):
    class Meta:
        managed = False
        db_table = 'skill_card_growth_m'

    skill_card_growth_id = models.IntegerField(primary_key=True)  # 参照
    # レアリティCommon = 1UnCommon = 2Rare = 3Epic = 4Legendary = 5Mystic = 6Special = 100
    group_id = models.IntegerField()
    level = models.IntegerField()  # レベル
    card_lv_table_id = models.IntegerField()  # 効果量
    num = models.IntegerField()  # このレベルに必要な枚数
    gold = models.IntegerField()  # このレベルに必要なゴールド
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.skill_card_growth_id}'
