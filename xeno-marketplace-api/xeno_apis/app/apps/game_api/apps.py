from django.apps import AppConfig


class GameAPIConfig(AppConfig):
    name = 'apps.game_api'

    def ready(self):
        '''GameAPI Setup'''
        try:
            from . import models
            from .core import Auth
            keyDetails = models.APIKey.objects.filter(enabled=True)
            Auth.setApiKeys(keyDetails)
        except:
            pass
