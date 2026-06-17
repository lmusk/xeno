
from django.core.management.base import BaseCommand
from apps.core.exceptions import XenoException
from django.db.models import F
from apps.portal_api.models import UserTokenExpiration, UserBalance
from datetime import date
from django.db import transaction


class Command(BaseCommand):
    help = "Check Token Expirations"

    def handle(self, *args, **options):
        dry_run = options['dry_run']

        with transaction.atomic():
            user_token_expirations = UserTokenExpiration.objects.filter(
                expired=False,
                expiration_date__lt=date.today()
            ).annotate(token_code=F('token__token_code'), payment_method=F('token_purchase__payment_method')).order_by('user_id', 'expiration_date', 'token_id')

            for i in user_token_expirations:
                user_balance = UserBalance.objects.get(
                    user=i.user, token=i.token)

                if i.payment_method == 'CREDIT':
                    amount_old = user_balance.credit_card_buy_amount
                    amount_new = amount_old - i.remain_amount
                    user_balance.credit_card_buy_amount = amount_new
                elif i.payment_method == 'CRYPTO':
                    amount_old = UserBalance.objects.get(
                        user=i.user, token=i.token).crypto_buy_amount
                    amount_new = amount_old - i.remain_amount
                    user_balance.crypto_buy_amount = amount_new
                else:
                    raise XenoException(
                        f'Unsupported payment method. (UserTokenExpiration id={i.id}: {i.payment_method})')

                i.expired = True

                if not dry_run:
                    user_balance.save()
                    i.save()

                print('Expired: '
                      f'{i.expiration_date}: '
                      f'user={i.user.id.hex}: '
                      f'user_token_expiration={i.id}: '
                      f'{i.token_code}: '
                      f'{float(i.remain_amount)} '
                      f'({i.payment_method} BUY): '
                      f'{float(amount_old)} => {float(amount_new)}'
                      )

    def add_arguments(self, parser):
        parser.add_argument('--dry-run', action='store_true')
