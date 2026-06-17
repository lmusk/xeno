import threading
import queue

__q = queue.Queue()


def __worker():
    from apps.core.web3api import Web3API
    from django.db import close_old_connections

    while True:
        try:
            item = __q.get()

            close_old_connections()

            nft = item['nft']
            ipfs_image_uri = item['ipfs_image_uri']

            arweave_uri = Web3API.nft_store_arweave(ipfs_image_uri)
            nft.ipfs_image_uri = arweave_uri
            nft.save()
        except Exception as e:
            print(e)

        __q.task_done()


for _ in range(5):
    threading.Thread(target=__worker, daemon=True).start()


def put_arweave_store_queue(nft, ipfs_image_uri):
    __q.put({'nft': nft, 'ipfs_image_uri': ipfs_image_uri})
