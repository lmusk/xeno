from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework import exceptions
from apps.game_api.core import Auth


class GameAPIAuthentication(BaseAuthentication):
    type = 'Bearer'
    model = None

    def authenticate(self, request):
        auth = get_authorization_header(request).split()

        if not auth or auth[0].lower() != self.type.lower().encode():
            raise exceptions.AuthenticationFailed()

        if len(auth) != 2:
            raise exceptions.AuthenticationFailed()

        try:
            api_key = auth[1].decode()
            auth_user_info = Auth.get(api_key)
            return (auth_user_info, api_key)
        except:
            raise exceptions.AuthenticationFailed()

    def authenticate_header(self, request):
        pass


def auth_write_required(func):
    def checker(cls, request, *args, **kwargs):
        if request.user['role'] < Auth.Role.READ_WRITE:
            raise exceptions.AuthenticationFailed()
        return func(cls, request, *args, **kwargs)
    return checker
