from datetime import datetime, timedelta, timezone

from django.core.management.base import BaseCommand
from django.db import transaction

from apps.portal_api.models import CurrencyExchangeRate


class Command(BaseCommand):
    help = "Daily events"

    def handle(self, *args, **options):

        with transaction.atomic():
            rates = CurrencyExchangeRate.objects.filter(rate_timestamp__lt=datetime.now(tz=timezone.utc)-timedelta(days=7))
            print('rates: ' 
                  f'{len(rates)}'
                  f'{datetime.now(tz=timezone.utc)}')
            rates.delete()

    def add_arguments(self, parser):
        pass
