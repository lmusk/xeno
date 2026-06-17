from django.db import models


class XenoMaster_SkillCardM(models.Model):
    class Meta:
        managed = False
        db_table = 'skill_card_m'

    skill_card_id = models.IntegerField(primary_key=True)  # 参照
    # レアリティCommon = 1UnCommon = 2Rare = 3Epic = 4Legendary = 5Mystic = 6Special = 100
    rarity = models.IntegerField()
    card_kind = models.IntegerField()  # カードの種別
    unit_class = models.IntegerField()  # 装備できるクラス
    special_body_parts_id = models.IntegerField()  # 必殺カードで変わる部位情報
    # 入力値はarena_class_setting_mのarena_class_setting_idを参照する
    drop_arena = models.IntegerField()
    release_flg = models.BooleanField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.skill_card_id}'
