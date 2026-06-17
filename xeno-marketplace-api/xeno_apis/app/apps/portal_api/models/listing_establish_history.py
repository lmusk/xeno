from django.db import models
from apps.portal_api.models import User
from apps.portal_api.models import NFTListing


class ListingEstablishHistory(models.Model):
    class Meta:
        db_table = 'listing_establish_histories'
        verbose_name = ':isting Establish History'
        verbose_name_plural = '取引成立履歴'

    id = models.AutoField(primary_key=True)

    listing = models.ForeignKey(NFTListing,
                             verbose_name="Listing",
                             on_delete=models.CASCADE)

    to_user = models.ForeignKey(User,
                             verbose_name="ユーザー",
                             on_delete=models.CASCADE)

    created_at = models.DateTimeField(verbose_name='登録日時', auto_now_add=True)

    def __str__(self):
        return self.id
