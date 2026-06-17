import json
from apps.core.exceptions import *
from apps.core.xeno_nft_service import *
from apps.portal_api.models import *
from apps.core import UserService
from django.db import transaction

class ESWNFTService:
    def __new__(cls):
        raise NotImplementedError()
    
    @classmethod
    def get_nfts(cls, **kwargs):
        with transaction.atomic():
            user = UserService.get(**kwargs)

            qs = ESWNFT.objects.filter(
                owner=user
            )

            if qs.count() >= 1:
                qs = qs.order_by('-created_at', '-id')
                list_nfts = []
                for i in qs:
                    image_path = ESWNFTImagePath.objects.get(
                        id=i.image_path_id)
                    nft = {
                        'id': i.id,
                        'name': i.name,
                        'serial_id': i.serial_id,
                        'owner_id': i.owner_id,
                        'image_path':  image_path.image_path,
                        'created_at': i.created_at,
                    }
                    list_nfts.append(nft)
                
                list_nfts.sort(key=lambda t: t['created_at'], reverse=True)
                return list_nfts
            return []
