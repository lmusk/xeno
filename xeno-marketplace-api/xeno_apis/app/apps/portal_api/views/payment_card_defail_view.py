from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import PaymentDeleteCardSerializer
from apps.core.payment_service import delete_card


class PaymentCardDetailAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    # カード削除
    def delete(self, request: Request, **kwargs):
        serializer = PaymentDeleteCardSerializer(data=kwargs)
        serializer.is_valid(raise_exception=True)
        data = delete_card(user_id=request.user.id.hex,
                           card_id=serializer.validated_data['card_id'])
        return Response(data=data, status=status.HTTP_200_OK)
