from django.db import models


class XenoMaster_WeaponM(models.Model):
    class Meta:
        managed = False
        db_table = 'weapon_m'

    weapon_id = models.IntegerField(primary_key=True)
    unit_class = models.IntegerField()  # 装備できるクラス
    name_jp = models.TextField()  # 名前
    name_en = models.TextField()  # 名前
    name_key = models.TextField() # 言語キー
    description_jp = models.TextField()  # 説明
    description_en = models.TextField()  # 説明
    # レアリティ Common=1 UnCommon=2 Rare=3 Epic=4 Legendary=5 Mystic=6
    rarity = models.IntegerField()
    rarity_up_group = models.IntegerField()  # 進化グループ同じ値の物のレア違いに進化する
    icon_name = models.TextField()  # アイコン
    body_parts_id = models.IntegerField()  # 対応するボディーパーツのID
    growth_group_id = models.IntegerField()  # 成長コストテーブル
    release_flg = models.BooleanField()
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.weapon_id}:{self.name_jp}'
