from rest_framework.views import APIView
from apps.portal_api.models import *
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.portal_api.serializers import UserNFTQuantitiesSerializer
from apps.core.authentication import JWTAuthentication
from django.db.models import Q


class UserNFTQuantitiesAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request):
        user = request.user

        nft_type_qs = NFTType.objects.order_by('id')

        nft_conditions = (Q(owner=user) &
                          ~Q(status=NFT.Status.BURN) &
                          ~Q(status=NFT.Status.WITHDRAWED) &
                          ~Q(status=NFT.Status.CLOSED))

        if user.game_user_id:
            nft_unit_ids = XenoShared_UserUnitT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id, delete_flg=False).values_list('nft_unit_id')
            ids = [i[0] for i in nft_unit_ids]
            unit_count = XenoNFT_NFTUnitT.objects.filter(
                nft_unit_id__in=ids, rarity=0).count()

            nft_weapon_ids = XenoShared_UserWeaponT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id, delete_flg=False).values_list('nft_weapon_id')
            ids = [i[0] for i in nft_weapon_ids]
            weapon_count = XenoNFT_NFTWeaponT.objects.filter(
                nft_weapon_id__in=ids, rarity__in=[1, 2]).count()

            nft_charm_ids = XenoShared_UserCharmT.objects.using(user.game_user_id).filter(
                user_id=user.game_user_id, delete_flg=False).values_list('nft_charm_id')
            ids = [i[0] for i in nft_charm_ids]
            charm_count = XenoNFT_NFTCharmT.objects.filter(
                nft_charm_id__in=ids, rarity__in=[1, 2]).count()

            treasure_chest_count = XenoShared_UserTreasureChestT.objects.using(
                user.game_user_id).filter(user_id=user.game_user_id, status=1, type__in=[1, 4, 5], delete_flg=False).count()
        else:
            unit_count = 0
            weapon_count = 0
            charm_count = 0
            treasure_chest_count = 0

        data = []
        for nft_type in nft_type_qs:
            item = {
                'nft_type_id': nft_type.id,
                'nft_type_code': nft_type.code,
                'quantity': NFT.objects.filter(nft_conditions, nft_type=nft_type).count()
            }

            if nft_type.code == NFTType.Code.XENO:
                item['quantity'] += unit_count
            elif nft_type.code == NFTType.Code.WEAPON:
                item['quantity'] += weapon_count
            elif nft_type.code == NFTType.Code.CHARM:
                item['quantity'] += charm_count
            elif nft_type.code == NFTType.Code.NFT_BOX:
                item['quantity'] += treasure_chest_count

            data.append(item)

        serializer = UserNFTQuantitiesSerializer(
            data=data,
            many=True
        )
        serializer.is_valid(raise_exception=True)

        return Response(data={'data': serializer.data}, status=status.HTTP_200_OK)
