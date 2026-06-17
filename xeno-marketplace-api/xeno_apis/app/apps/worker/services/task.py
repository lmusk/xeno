import json

from apps.core import NFTService, CurrencyExchangeRateService,TokenService

class TaskService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def put(cls, data: str):
        print("Receive: ", data)
        y = json.loads(data)
        if y["task"] == "exchange_rate":
            CurrencyExchangeRateService.create(
                symbol=y['data']['symbol'] + y['data']['quote'][0]['symbol'],
                rate=y['data']['quote'][0]['price'],
                rate_timestamp=y['data']['last_updated']
            )
        elif y["task"] == "change_nft_status":
            NFTService.change_nft_status_from_importing_to_open()

        # 仮想通貨送金
        elif y["task"] == "market_withdraw":
            TokenService.market_withdraw()

        # 仮想通貨送金ステータス更新
        elif y["task"] == "market_withdraw_update_status":
            TokenService.market_withdraw_update_status()
