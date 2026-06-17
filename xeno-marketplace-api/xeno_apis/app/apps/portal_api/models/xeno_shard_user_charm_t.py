from django.db import models
from apps.portal_api.models import XenoShardModel


class XenoShared_UserCharmT(XenoShardModel):
    class Meta:
        managed = False
        db_table = 'user_charm_t'

    user_charm_id = models.BigIntegerField(primary_key=True)
    user_id = models.BigIntegerField()
    nft_charm_id = models.BigIntegerField()
    status = models.IntegerField()
    create_time = models.DateTimeField()  # 作成日時
    create_api = models.IntegerField()  # 作成者ID
    update_time = models.DateTimeField()  # 更新日時
    update_api = models.IntegerField()  # 更新者ID
    delete_flg = models.BooleanField()  # 削除フラグ

    def __str__(self):
        return f'{self.user_charm_id}:user_id={self.user_id}:nft_charm_id={self.nft_charm_id}'
