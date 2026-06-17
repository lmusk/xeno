from django.http import HttpResponseRedirect
from rest_framework.views import APIView
from rest_framework.request import Request
from rest_framework.views import APIView
from apps.core import payment_service
from apps.portal_api.serializers import Payment3DSCallbackSerializer


class Payment3DSCallbackAPIView(APIView):
    # ユーザー認証不要API

    def post(self, request: Request, id: str):
        requestData = request.data.copy()
        requestData.update(request.query_params)

        serializer = Payment3DSCallbackSerializer(data=requestData)
        serializer.is_valid(raise_exception=True)

        uri = payment_service.payment_authentication(
            order_id=id,
            access_id=serializer.validated_data['access_id'],
            param=serializer.validated_data['param'],
            event=serializer.validated_data['event'])

        return HttpResponseRedirect(redirect_to=uri)
