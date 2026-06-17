from django.db import models
from apps.portal_api.models import XenoShardModel


class XenoShared_UserUnitT(XenoShardModel):
    class Meta:
        managed = False
        db_table = 'user_unit_t'

    user_unit_id = models.BigIntegerField(primary_key=True)
    user_id = models.BigIntegerField()
    nft_unit_id = models.BigIntegerField()
    status = models.IntegerField()
    training_type = models.IntegerField()
    training_end_time = models.IntegerField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.user_unit_id}:user_id={self.user_id}:nft_unit_id={self.nft_unit_id}'
