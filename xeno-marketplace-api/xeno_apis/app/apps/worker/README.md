### token_withdrawal

docker compose exec worker python /app/manage.py runscript consumer_kinesis --script-args '{"msg":"token_withdrawal","networkId":"97","tokenType":0,"from":"0x2BAf968Bcbf12a5116cE1D4901C00BCfb2379507","to":"0x26bdf75C1A3559060B10206AC99Af5A6dAb2aA03","amount":0.1,"txHash":"0x89d5b35ce89bd404962a5f0ada47a6b6c4a1308a8fd99dd9fa9fa2dbfc86a724","minedAt":1671201757,"confirmedAt":1672383184697}' xeno-dev-web3-stream

### token_deposit

docker compose exec worker python /app/manage.py runscript consumer_kinesis --script-args '{
    "msg": "token_deposit",
    "symbol": "BUSD",
    "networkId": "97",
    "txHash": "0x976712a6e05cb9ee6731a78a7b837219ab286f49e47404b3a724d95749bd8c20",
    "status": "SUCCESS",
    "from": "0xf4075c300acf2742a318f4302d28871bb9179f5d",
    "to": "0xcaa3fdbb6e5a81d0d2e4805999a27b1347c590c4",
    "amount": "2.000000",
    "gasFee": "0.000403510000",
    "minedAt": "1679679960",
    "createdAt": 1679680116448
}' xeno-dev-web3-stream

### exchange_rate

docker compose exec worker python /app/manage.py runscript scheduled_tasks --script-args '{"task":"exchange_rate","data":{"last_updated":1680687362812,"quote":[{"symbol":"USD","price":0.03628263129181316}],"symbol":"UXE"}}'
docker compose exec worker python /app/manage.py runscript scheduled_tasks --script-args '{"task":"exchange_rate","data":{"symbol":"USD","last_updated":1681232546000,"quote":[{"symbol":"JPY","price":133.72385713995394}]}}'
docker compose exec worker python /app/manage.py runscript scheduled_tasks --script-args '{"task":"exchange_rate","data":{"symbol":"GXE","last_updated":1681232520000,"quote":[{"symbol":"USD","price":0.06487506008645902}]}}'

### change_nft_status

docker compose exec worker python /app/manage.py runscript scheduled_tasks --script-args '{"task":"change_nft_status"}'
