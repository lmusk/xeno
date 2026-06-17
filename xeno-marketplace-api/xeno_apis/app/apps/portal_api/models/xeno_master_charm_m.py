from django.db import models


class XenoMaster_CharmM(models.Model):
    class Meta:
        managed = False
        db_table = 'charm_m'

    charm_id = models.IntegerField(primary_key=True)
    charm_kind = models.IntegerField()  # チャーム種別
    charm_set_id = models.IntegerField()
    # レアリティ Common=1 UnCommon=2 Rare=3 Epic=4 Legendary=5 Mystic=6
    rarity = models.IntegerField()
    rarity_up_group = models.IntegerField()  # 進化グループ同じ値の物のレア違いに進化する
    name_jp = models.TextField()  # 名前
    name_en = models.TextField()  # 名前
    name_key = models.TextField() # 言語キー
    icon_id = models.IntegerField()  # アイコン
    prefab_id = models.IntegerField()  # プレファブのID
    passive_id = models.IntegerField()  # パッシブのID
    growth_group_id = models.IntegerField()  # 成長コストテーブル
    release_flg = models.BooleanField()
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.charm_id}:{self.name_jp}'
