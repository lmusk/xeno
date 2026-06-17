from django.db import models
from apps.portal_api.models import XenoMaster_SkillCardM


class XenoMaster_SkillCardVariationM(models.Model):
    class Meta:
        managed = False
        db_table = 'skill_card_variation_m'

    skill_card_variation_id = models.IntegerField(primary_key=True)
    skill_card = models.ForeignKey(
        XenoMaster_SkillCardM, db_column='bind_skill_card_Id', on_delete=models.PROTECT)  # 紐づくカード
    VariationType = models.IntegerField()  # バリエーションタイプ ※ これだけPascalCaseのカラム名は正しい
    name_jp = models.TextField()  # 名前
    name_en = models.TextField()  # 名前
    name_key = models.TextField() # 言語キー
    # 説明＿日本語{効果のId}：スキル効果量が入る　効果のId→skill_card_eff_mの[effect_order]値{効果のId.パラメータ名}　カンマで区切るパラメータ名はskill_card_eff_mの対応カラム        effect         : effect_value        buff         : buff_strength        correction         : correction_param_1        {効果のId.Summon.パラメータ名}        hp        : effect_value        card : 召喚ユニットの行動のカードの説明文を引用
    description_jp = models.TextField()
    description_en = models.TextField()  # 説明＿英文
    description_key = models.TextField()  # 説明
    card_icon_id = models.IntegerField()  # アイコン
    cost = models.IntegerField()  # コスト-1の場合全消費
    select_type = models.IntegerField()  # 選択タイプ
    ignore_formation = models.BooleanField()  # 陣形無視するか？
    consecutive_activation_value_type = models.IntegerField()  # 連続発動回数種別
    consecutive_activation_value = models.IntegerField()  # 連続発動回数
    consecutive_activation_correction_type = models.IntegerField()  # 連続発動補正種別
    consecutive_activation_correction_param_type = models.IntegerField()  # 連続発動補正パラメーター種別
    consecutive_activation_correction_param_1 = models.IntegerField()  # 連続発動補正パラメーター1
    consecutive_activation_correction_param_2 = models.IntegerField()  # 連続発動補正パラメーター2
    consecutive_activation_correction_condition_type = models.IntegerField()  # 連続発動補正条件
    # 連続発動補正条件パラメーター1
    consecutive_activation_correction_condition_param_1 = models.IntegerField()
    # 連続発動補正条件パラメーター2
    consecutive_activation_correction_condition_param_2 = models.IntegerField()
    card_motion_name = models.TextField()  # モーション名
    card_timeline_name = models.TextField()  # タイムライン名
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    @property
    def bind_skill_card_Id(self):
        return self.skill_card.skill_card_id

    def __str__(self):
        return f'{self.skill_card_variation_id}:{self.name_jp}'
