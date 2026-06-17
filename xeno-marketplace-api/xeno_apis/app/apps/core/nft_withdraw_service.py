import threading
import queue

__q = queue.Queue()


def __worker():
    from apps.core.web3api import Web3API
    from apps.core.exceptions import XenoException
    from apps.portal_api.models import NFTWithdrawalNetwork
    from django.utils import timezone
    from django.db import close_old_connections
    import json

    while True:
        try:
            item = __q.get()

            close_old_connections()

            nft_withdrawal = item['nft_withdrawal']
            network = item['network']

            nft = nft_withdrawal.nft

            if nft.minted_at is None:
                try:
                    nft.status = 'MINTING'
                    nft.save()

                    data = Web3API.mint(
                        network_chain_id=network.chain_id,
                        nft_token_id=nft.nft_token_id,
                        meta_uri=nft.metadata_uri)
                    # print(data)

                    nft.minted_at = timezone.now()
                    nft.save()
                except XenoException as e:
                    error = json.loads(e.detail)['errors'][0]
                    if error['error_code'] == 'E004':
                        # E004 = Item has already been mined.
                        pass
                    else:
                        raise (e)

            nft.status = 'WITHDRAWING'
            nft.save()

            data = Web3API.nft_withdraw(
                to=nft_withdrawal.user.wallet_address,
                network_chain_id=network.chain_id,
                nft_token_id=nft.nft_token_id)
            # print(data)

            NFTWithdrawalNetwork.objects.create(
                from_address=data.from_address,
                to_address=data.to_address,
                tx_hash=data.tx_hash,
                transaction_fee=0,  # TODO
                fee_token=None,  # TODO
                network=network,
                nft_withdrawal=nft_withdrawal)

            nft_withdrawal.withdraw_status = 'CONFIRMING'
            nft_withdrawal.save()
        except Exception as e:
            nft_withdrawal.nft.status = 'OPEN'
            nft_withdrawal.nft.save()
            print(e)

        __q.task_done()


for _ in range(5):
    threading.Thread(target=__worker, daemon=True).start()


def put_nft_withdraw_queue(nft_withdrawal, *, network):
    __q.put({
        'nft_withdrawal': nft_withdrawal,
        'network': network
    })
