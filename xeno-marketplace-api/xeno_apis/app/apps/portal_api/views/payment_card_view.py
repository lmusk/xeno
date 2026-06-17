from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from apps.core.authentication import JWTAuthentication
from apps.portal_api.serializers import PaymentAddCardSerializer, PaymentDeleteCardSerializer
from apps.core.payment_service import add_card, get_cards, delete_card


class PaymentCardAPIView(APIView):
    authentication_classes = [JWTAuthentication]

    # カード登録
    def post(self, request: Request):
        serializer = PaymentAddCardSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = add_card(**serializer.validated_data,
                        user_id=request.user.id.hex)
        return Response(data=data, status=status.HTTP_200_OK)

    # カード一覧取得
    def get(self, request: Request):
        data = get_cards(request.user.id.hex)
        return Response(data=data, status=status.HTTP_200_OK)
