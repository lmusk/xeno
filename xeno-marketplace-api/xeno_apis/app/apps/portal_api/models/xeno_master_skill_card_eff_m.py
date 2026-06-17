from django.db import models


class XenoMaster_SkillCardEffM(models.Model):
    class Meta:
        managed = False
        db_table = 'skill_card_eff_m'

    skill_card_eff_id = models.IntegerField(primary_key=True)  # 参照
    bind_skill_card_Id = models.IntegerField()  # 紐づくカード
    effect_order = models.IntegerField()  # 効果順（重複不可）
    target_type = models.IntegerField()  # 対象範囲
    target_count_type = models.IntegerField()  # 対象数種別
    target_count = models.IntegerField()  # 対象数
    effect_type = models.IntegerField()  # 効果種別
    effect_condition_type = models.IntegerField()  # 効果発動条件
    effect_condition_param_1 = models.IntegerField()  # 効果発動条件パラメーター
    effect_condition_param_2 = models.IntegerField()  # 効果発動条件パラメーター
    effect_value_type = models.IntegerField()  # 効果値種別
    effect_value = models.IntegerField()  # 効果値
    effect_value_2 = models.IntegerField()  # 効果値2
    effect_attribute = models.IntegerField()  # 効果属性
    attribute_condition_type = models.IntegerField()  # 効果属性条件
    attribute_condition_param_1 = models.IntegerField()  # 効果属性条件パラメーター1
    attribute_condition_param_2 = models.IntegerField()  # 効果属性条件パラメーター2
    buff_id = models.IntegerField()  # バフId
    buff_strength_type = models.IntegerField()  # バフの強度種別
    # バフの強度BuffId名の尻の括弧内によって入れる値が変わる(％) → 割合を1000倍した数値(値) → 直の値括弧無し→入れなくていい
    buff_strength = models.IntegerField()
    buff_turn = models.IntegerField()  # ターン数
    correction_type = models.IntegerField()  # 補正種別
    correction_param_type = models.IntegerField()  # 補正パラメーター種別
    correction_param_1 = models.IntegerField()  # 補正パラメーター1
    correction_param_2 = models.IntegerField()  # 補正パラメーター2
    correction_condition_type = models.IntegerField()  # 補正条件
    correction_condition_param_1 = models.IntegerField()  # 補正条件パラメーター1
    correction_condition_param_2 = models.IntegerField()  # 補正条件パラメーター2
    # この数値にカードレベルをかけたものが次の値に直に加算されるeffect_valuebuff_strength
    additional_value_card_lv = models.IntegerField()
    # (この数値＊対応武器パッシブレベル)%だけ下記の値に加算される今の所一律10 = 10%/lveffect_valuebuff_strength
    additional_value_weapon_lv = models.IntegerField()
    skill_card_growth_group_id = models.IntegerField()  # スキルレベルによる威力補正id
    summon_unit_id = models.IntegerField()  # 召喚ユニットId
    summon_attribute = models.IntegerField()  # 召喚属性
    summon_attribute_param_1 = models.IntegerField()  # 召喚属性パラメーター1
    summon_attribute_param_2 = models.IntegerField()  # 召喚属性パラメーター2
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.skill_card_eff_id}'
