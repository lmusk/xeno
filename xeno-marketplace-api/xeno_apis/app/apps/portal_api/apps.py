from django.apps import AppConfig


class PortalAPIConfig(AppConfig):
    name = 'apps.portal_api'

    def ready(self):
        from .signals import histories
