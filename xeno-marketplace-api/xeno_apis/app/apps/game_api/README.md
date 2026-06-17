# game-api

## API Keyの登録方法

```
./manage.py shell_plus

>>> key = APIKey()
>>> key.description = 'キーの説明'
>>> key.role = 2 # 1=READ_ONLY 2=READ_WRITE
>>> key.enabled = True
>>> key.save()

>>> # 登録データ確認
>>> key
<APIKey: 1:c965da4e-c6c6-47ed-a85a-e69270fac9e6:role=1:enabled=True:キーの説明>

>>> # APIのヘッダに指定するBase64テキストの取得
>>> import base64
>>> print(base64.b64encode(key.key.bytes).decode())
yWXaTsbGR+2oWuaScPrJ5g==
```

## 開発時のメモ

開発時、要件定義書に記載がなく、開発側おまかせとなっている部分などの記録です。

### メールアドレス認証について

- 認証コードは英大文字6文字とする
  - 数字と間違いやすい文字は取り除いている(IとO)
  - ''.join(random.sample(re.sub('[IO]', '', string.ascii_uppercase), 6))
- 認証が完了したら、認証コードはテーブルから削除する
- 認証が完了する前に、再度認証コードが発行されたら、前の認証コードは無効とする

### 有効期限切れのトークンを無効にするコマンド

```
/app/manage.py check_token_expirations [--dry-run]
```

- 有効期限切れ`user_token_expiration`を検索し1件ずつ処理する
- `user_token_expiration.expired`を`False(0)`にする
- `user_balance.amount`から有効期限切れトークンのamountを差し引く
  - `payment_method`が`CREDIT`の場合は、`credit_card_buy_amount`から差し引く
  - `payment_method`が`CRYPTO`の場合は、`crypto_buy_amount`から差し引く∏

```
# /app/manage.py check_token_expirations

Expired: 2023-04-12: user=f67a214347e44fd091bed9ed07b94fbc: user_token_expiration=22: BUSD: 10.0 (CREDIT BUY): 20.0 => 10.0
Expired: 2023-04-13: user=f67a214347e44fd091bed9ed07b94fbc: user_token_expiration=21: EPOp: 0.0 (CREDIT BUY): 200.0 => 200.0
Expired: 2023-04-14: user=f67a214347e44fd091bed9ed07b94fbc: user_token_expiration=12: EPOp: 930.0 (CRYPTO BUY): 930.0 => 0.0
Expired: 2023-04-15: user=f67a214347e44fd091bed9ed07b94fbc: user_token_expiration=19: EPOp: 5.0 (CREDIT BUY): 200.0 => 195.0
```

`--dry-run` オプションをつけると、データベースのアップデートは行わずに、有効期限切れのトークンの確認ができます。
```
/app/manage.py check_token_expirations --dry-run
```
