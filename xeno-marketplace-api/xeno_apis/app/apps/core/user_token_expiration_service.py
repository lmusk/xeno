from typing import List, Dict, Union, Optional
from django.db.models import QuerySet
from multiprocessing.managers import BaseManager
from apps.core import *
from apps.core.exceptions import *
from apps.portal_api.models import *
from django.db.models import Q
from decimal import *
from django.db.models import F
from django.core.exceptions import ObjectDoesNotExist
from collections import defaultdict
from apps.portal_api.serializers.user_token_expiration_serializer import UserTokenExpirationSerializer


class UserTokenExpirationService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def get(cls, **kwargs) -> Optional[QuerySet]:
        '''消滅期限の通知'''
        try:

            user = UserService.get(**kwargs)
            records = UserTokenExpiration.objects.filter(
                Q(user__id=user.id.hex) &
                Q(remain_amount__gte=1) &
                Q(expired=False)
            )

        except ObjectDoesNotExist:
            records = None

        return records

    # フロント用に返却リストをフォーマット変更
    @classmethod
    def change_format(cls, user_token_expirations: Optional[QuerySet]) -> Dict[str, List[Dict[str, Union[str, int]]]]:

        if user_token_expirations is None:
            return {"Gcoin": [], "Ucoin": [], "MM": []}
        
        records = user_token_expirations
        token_type_records = defaultdict(list)

        for record in records:
            serialized_record = UserTokenExpirationSerializer(
                record).data  # シリアライズ
            token_type_records[record.token.id].append(
                serialized_record)  # シリアライズしたデータを追加

        result = {
            "Gcoin": token_type_records.get(1, []),
            "Ucoin": token_type_records.get(2, []),
            "MM": token_type_records.get(4, []),
        }

        return result
