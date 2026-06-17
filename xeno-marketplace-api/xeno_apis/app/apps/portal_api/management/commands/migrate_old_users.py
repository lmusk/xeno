from django.core.management.base import BaseCommand
from apps.portal_api.models import XenoInitialSale_User, User
from django.db.models import Q

class Command(BaseCommand):
    help = "Migrate old users"

    def handle(self, *args, **options):
        dry_run = options['dry_run']

        User._meta.get_field('created_at').auto_now_add = False
        User._meta.get_field('updated_at').auto_now = False

        old_users = XenoInitialSale_User.objects.order_by('id')

        for old_user in old_users:
            if old_user.email:
                exist_users = User.objects.filter(Q(wallet_address=old_user.wallet_address) | Q(email=old_user.email.lower()))
            else:
                exist_users = User.objects.filter(wallet_address=old_user.wallet_address)
            if exist_users.exists():
                for user in exist_users:
                    print(
                        'Already migrated: '
                        f'wallet_address={user.wallet_address} '
                        f'email={user.email}')
                continue

            user = User(
                wallet_address=old_user.wallet_address,
                email=old_user.email,
                login_enabled=True,
                status=User.Status.ACTIVE,
                created_at=old_user.created_at,
                updated_at=old_user.updated_at)

            if not dry_run:
                user.save()

            print(
                'Migrated: '
                f'wallet_address={user.wallet_address} '
                f'email={user.email} '
            )

    def add_arguments(self, parser):
        parser.add_argument('--dry-run', action='store_true')
