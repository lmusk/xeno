from django.db import models


class XenoMaster_UnitM(models.Model):
    class Meta:
        managed = False
        db_table = 'unit_m'

    unit_id = models.IntegerField(primary_key=True)
    name = models.TextField()  # キャラクター名
    # レアリティ0:F2P(無料版)1:通常版11:G112:G213:G314:G415:G520:GSS
    rarity = models.IntegerField()
    unit_class = models.IntegerField()  # 役割
    icon_id = models.IntegerField()  # アイコンのId
    prefab_id = models.IntegerField()  # ユニットのプレファブId
    level_growth_group_id = models.IntegerField()  # レベル成長グループ
    special_growth_group_id = models.IntegerField()  # 必殺技成長テーブル
    earn_growth_group_id = models.IntegerField()  # Earn成長テーブル
    spd = models.IntegerField()  # 役割
    earn = models.IntegerField()  # 初期値
    token_limit = models.IntegerField()  # トークン獲得最大値
    special_card_group_id = models.IntegerField()  # 必殺技抽選グループ
    passive_group_id = models.IntegerField()  # パッシブ抽選グループ
    body_parts = models.IntegerField()  # 見た目固定のパーツ番号コラボキャラは900～9XX：UnitIDのコラボ連番
    g_passive = models.IntegerField()  # ジェネシスパッシブUT獲得量N倍千分率
    release_flg = models.BooleanField()
    create_time = models.DateField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.unit_id}:{self.name}'
