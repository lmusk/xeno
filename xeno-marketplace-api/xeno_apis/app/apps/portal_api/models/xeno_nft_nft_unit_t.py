from django.db import models


class XenoNFT_NFTUnitT(models.Model):
    class Meta:
        managed = False
        db_table = 'nft_unit_t'

    nft_unit_id = models.BigIntegerField(primary_key=True)
    nft_token_id = models.BigIntegerField()  # CommonシステムにNFTを登録した際の戻り値を登録
    serial_id = models.BigIntegerField()
    emission_number = models.IntegerField()
    emission_number_rarity = models.IntegerField()
    emission_number_class = models.IntegerField()
    status = models.IntegerField()
    unit_id = models.IntegerField()
    rarity = models.IntegerField()
    level = models.IntegerField()
    hp = models.IntegerField()  # 体力
    attack = models.IntegerField()  # 攻撃力',
    speed = models.IntegerField()  # 速さ',
    earn_level = models.IntegerField()
    earn = models.IntegerField()
    special_card_id = models.IntegerField()
    special_level = models.IntegerField()
    passive_id_1 = models.IntegerField()
    passive_id_1_level = models.IntegerField()
    passive_id_2 = models.IntegerField()
    passive_id_2_level = models.IntegerField()
    passive_reroll_count = models.IntegerField()
    g_passive = models.IntegerField()
    parts_setting_id = models.IntegerField()
    get_token = models.IntegerField()
    parts_info = models.TextField()
    param_path = models.TextField()
    image_name = models.TextField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.nft_unit_id}'
