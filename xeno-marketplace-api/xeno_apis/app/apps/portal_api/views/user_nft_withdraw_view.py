from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.core import NFTService
from apps.portal_api.serializers import UserNFTWithdrawSerializer, UserNFTWithdrawDeprecatedSerializer, UserNFTWithdrawRsponseSerializer
from django.utils.decorators import method_decorator
from django.db import transaction


@method_decorator(transaction.non_atomic_requests, name='dispatch')
class UserNFTWithdrawAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request, pk: int):
        serializer = UserNFTWithdrawSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft_withdrawal = NFTService.withdraw(
            **serializer.data, nft_id=pk, user=request.user)
        data = UserNFTWithdrawRsponseSerializer(instance=nft_withdrawal).data

        return Response(data, status.HTTP_202_ACCEPTED)


# TODO: 後で消す
@method_decorator(transaction.non_atomic_requests, name='dispatch')
class UserNFTWithdrawDeprecatedAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request: Request):
        serializer = UserNFTWithdrawDeprecatedSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        nft_withdrawal = NFTService.withdraw(
            **serializer.data, user=request.user)
        data = UserNFTWithdrawRsponseSerializer(instance=nft_withdrawal).data

        return Response(data, status.HTTP_202_ACCEPTED)
