from apps.core import NFTService
from apps.core.exceptions import ParameterValidationException
from apps.portal_api.serializers import NFTDetailResponseSerializer
from apps.core.authentication import JWTAuthentication
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.request import Request
from rest_framework import status


class UserNFTDetailAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request: Request, pk):
        if pk == 0:
            nft_type_id = int(request.query_params.get('nft_type_id', 0))
            reference_id = int(request.query_params.get('reference_id', 0))
            if not nft_type_id:
                raise ParameterValidationException(key='nft_type_id')
            if not reference_id:
                raise ParameterValidationException(key='reference_id')
            data = NFTService.get_datail_dict(id=pk, user=request.user, nft_type_id=nft_type_id, reference_id=reference_id)
        else:
            data = NFTService.get_datail_dict(id=pk, user=request.user)
        serializer = NFTDetailResponseSerializer(data=data)
        serializer.is_valid(raise_exception=True)
        return Response(data=serializer.data, status=status.HTTP_200_OK)
