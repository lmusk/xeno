import json

from apps.core import TokenPurchaseService
from apps.core import TokenWithdrawlsService
from apps.core.nft_export import NFTExportService
from apps.core.nft_import import NFTImportService


class BlockchainUseCaseService:

    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def event(cls, data: str, topic: str):
        print("Receive: ", data)
        print("stream name: ", topic)
        y = json.loads(data)
        if y["msg"] == "token_withdrawal":
            TokenWithdrawlsService.update_status({
                "token_type": y["tokenType"],
                "amount": y["amount"],
                "wallet_address_from": y["from"],
                "wallet_address_to": y["to"],
                "network_id": y["networkId"],
                "tx_hash": y["txHash"],
                "mined_at": y["minedAt"],
                "confirmed_at": y["confirmedAt"],
                "gas_fee": y["gasFee"],
            })
        elif y["msg"] == "token_deposit":
            TokenPurchaseService.update_status({
                "symbol": y["symbol"],
                "amount": y["amount"],
                "wallet_address_from": y["from"],
                "wallet_address_to": y["to"],
                "network_id": y["networkId"],
                "tx_hash": y["txHash"],
                "mined_at": y["minedAt"],
                "created_at": y["createdAt"],
                "status": y["status"],
                "gas_fee": y["gasFee"],
            })
        elif y["msg"] == "nft_deposit":
            NFTImportService.update_status({
                "token_id": y["tokenId"],
                "wallet_address_from": y["from"],
                "wallet_address_to": y["to"],
                "network_id": y["networkId"],
                "tx_hash": y["txHash"],
                "mined_at": y["minedAt"],
                "created_at": y["createdAt"],
                "status": y["status"],
                "gas_fee": y["gasFee"],
            })
        elif y["msg"] == "nft_withdrawal":
            NFTExportService.update_status({
                "token_id": y["tokenId"],
                "confirmed_at": y["confirmedAt"],
                "wallet_address_to": y["to"],
                "network_id": y["networkId"],
                "tx_hash": y["txHash"],
                "gas_fee": y["gasFee"],
            })
