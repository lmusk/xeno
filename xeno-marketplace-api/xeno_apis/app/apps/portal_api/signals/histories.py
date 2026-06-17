from django.db.models.signals import post_save
from django.dispatch import receiver

from apps.portal_api.models import NFTSellersPaymentNetwork, NFTSellersPaymentNetworkHistory  # モデルのインポート


from apps.portal_api.models import User, UserHistory


@receiver(post_save, sender=User)
def post_save_user(sender, instance, created, **kwargs):
    UserHistory.create(instance)

# 仮想通貨送金処理の履歴
@receiver(post_save, sender=NFTSellersPaymentNetwork)
def create_history(sender, instance, **kwargs):
    NFTSellersPaymentNetworkHistory.objects.create(
        nft_seller_payment_network=instance,
        status=instance.status,
        tx_hash=instance.tx_hash,
        from_address=instance.from_address,
        to_address=instance.to_address,
        transaction_fee=instance.transaction_fee,
    )
