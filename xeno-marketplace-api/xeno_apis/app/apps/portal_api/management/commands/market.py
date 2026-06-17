from django.core.management.base import BaseCommand
from apps.core import *
from apps.core.exceptions import XenoException
from apps.portal_api.models import *
import sys
from decimal import Decimal


class Command(BaseCommand):
    help = "Market tool"

    def handle(self, *args, **options):
        # print(options)
        cmd = options['command']

        if cmd == 'list':
            self.list()
        elif cmd == 'buy':
            self.buy(options)
        elif cmd == 'sell':
            self.sell(options)

    def list(self):
        list = MarketService.list_queryset()

        print(list)

        for item in list:
            print(
                f'ID: {item.id}\n'
                f'    Token: {item.token}\n'
                f'    Selling Price: {float(item.selling_price)}\n'
                f'    NFT: {item.nft}\n'
            )

    def buy(self, options):
        user_id = self.get_opt(options, 'user')
        nft_id = self.get_opt(options, 'nft')
        price = self.get_opt(options, 'price')

        user = self.get_user(user_id)

        try:
            data = MarketService.buy(
                nft_id=nft_id, price=price, user=user)
            print(data)
        except Exception as e:
            self.error(e)

    def sell(self, options):
        user_id = self.get_opt(options, 'user')
        nft_id = self.get_opt(options, 'nft')
        selling_price = self.get_opt(options, 'price')

        user = self.get_user(user_id)

        try:
            data = MarketService.sell(
                nft_id=nft_id, selling_price=selling_price, user=user)
            print(data)
        except Exception as e:
            self.error(e)

    def add_arguments(self, parser):
        parser.add_argument('command', help='list, buy')
        parser.add_argument('--user', nargs=1, help='User ID')
        parser.add_argument('--price', nargs=1, type=Decimal, help='Price')
        parser.add_argument('--nft', nargs=1, type=int, help='NFT id')

    def get_opt(self, options, key):
        values = options.get(key)
        if values is None or len(values) == 0:
            self.error(f'--{key} option must be set')
        return values[0]

    def get_user(self, user_id):
        if '@' in user_id:
            return UserService.get(email=user_id)
        else:
            return UserService.get(id=user_id)

    def error(self, message):
        if isinstance(message, XenoException):
            print(f'{message.code}: {message.detail}')
        else:
            print(message)
        sys.exit(1)
