from django.db import models
from apps.portal_api.models import XenoShardModel


class XenoShared_UserTreasureChestT(XenoShardModel):
    class Meta:
        managed = False
        db_table = 'user_treasure_chest_t'

    user_treasure_chest_id = models.BigIntegerField(primary_key=True)
    user_id = models.BigIntegerField()
    type = models.IntegerField()
    status = models.IntegerField()
    expire_time = models.DateTimeField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.user_treasure_chest_id}'
