from rest_framework.authentication import BaseAuthentication, get_authorization_header
from django.conf import settings
from apps.portal_api.models import User
from apps.core.exceptions import AuthenticationException
import jwt


class JWTAuthentication(BaseAuthentication):
    key = 'Bearer'

    def authenticate(self, request):
        auth = get_authorization_header(request).split()

        if not auth or auth[0].lower() != self.key.lower().encode():
            raise AuthenticationException()

        if len(auth) != 2:
            raise AuthenticationException()

        try:
            jwt_token = auth[1]
            jwt_info = jwt.decode(jwt_token, settings.SECRET_KEY, 'HS256')

            user_id = jwt_info.get('user_id')
            user = User.objects.get(pk=user_id)

            if user.auth_token != jwt_token.decode():
                raise AuthenticationException()

            return (user, jwt_token)
        except jwt.ExpiredSignatureError:
            raise AuthenticationException('Timeout')
        except:
            raise AuthenticationException()
