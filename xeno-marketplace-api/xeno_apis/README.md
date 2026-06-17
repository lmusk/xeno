###

準備中

## 準備

## 開発環境サーバ起動方法

```
./manage.py runserver 0.0.0.0:8000
```

## DB マイグレーション

```
./manage.py migrate
```

### 初期データ投入

```
./load_initial_data.sh
```

### DB クリア

```
./db_initialization.sh

# データベースをクリアして、マイグレーションファイルを作り直します。
#
# 1. 全てのテーブルを削除
# 2. migrationesファイルを全て削除
# 3. makemigrations
# 4. migrate
# 5. 初期データ投入
```

## ローカル環境から Xeno Game DB への接続方法

1. VPN 接続

2. コンテナ内から

   ```
   ssh -i ~/.ssh/xeno-dev-bastion-ssh.pem 35.85.9.249 -l ec2-user -L13306:xeno-dev-game.cluster-ro-cjiykjcbjjoh.us-west-2.rds.amazonaws.com:3306

   # mysql -h127.0.0.1 -P13306 -uxenoGameRO_01 -p
   ```

## ローカル環境から Xeno xeno_initial_sale DB への接続方法

1. VPN 接続

2. コンテナ内から

   ```
   ssh -i ~/.ssh/xeno-dev-bastion-ssh.pem 35.85.9.249 -l ec2-user -L23306:xeno-portal-instance-1.cjiykjcbjjoh.us-west-2.rds.amazonaws.com:3306

   # mysql -h127.0.0.1 -P23306 -udev -p
   ```

## 設定しておくと便利な設定など

- ~/.ssh/config

  ```
  Host xeno-dev-bastion
  Hostname 35.85.9.249
  User ec2-user
  IdentityFile ~/.ssh/xeno-dev-bastion-ssh.pem
  LocalForward 13306 xeno-dev-game.cluster-ro-cjiykjcbjjoh.us-west-2.rds.amazonaws.com:3306
  LocalForward 23306 xeno-portal-instance-1.cjiykjcbjjoh.us-west-2.rds.amazonaws.com:3306
  ```

- ローカル環境から AWS 上の DB へ接続
  - 準備
    - VPN へ接続
    - ssh で踏み台サーバにログイン
      ```
      ssh xeno-dev-bastion
      ```
  - Game DB へ接続
    ```
    mysql -h127.0.0.1 -P13306 -uxenoGameRO_01 -p
    ```
  - xeno-initial-sale DB へ接続
    ```
    mysql -h127.0.0.1 P23306 -udev -p
    ```

## 旧ユーザーを新データベースに移行するコマンド

```
/app/manege.py migrate_old_users [--dry-run]
```

`xeno_initial_sale.users`テーブルのユーザーを、ポータルの`users`テーブルに移行します。

### 移行する項目

- wallet_address
- email
- created_at
- updated_at

移行先の`users`テーブルに、同じ wallet_address、email が存在する場合は、そのユーザーの移行をスキップします。

`--dry-run`オプションをつけてコマンドを実行すると、実際の migrate は行わずにログだけ確認ができます。

```
/app # ./manage.py migrate_old_users --dry-run
Migrated: wallet_address=0x8d834b4eCf449754affC35D9XXXXXXXXXXXXXXXX email=None
Migrated: wallet_address=0xde2fceF50CC71C18bA41c809XXXXXXXXXXXXXXXX email=None
Already migrated: wallet_address=0xF4075C300ACF2742A318f4302D28871bXXXXXXXX email=thang@3rtech.jp
Migrated: wallet_address=0x93c506d0B971d8696662B8aCXXXXXXXXXXXXXXXX email=None
Migrated: wallet_address=0x2CFbd60E6781D5cCF55EA6e5XXXXXXXXXXXXXXXX email=None
Migrated: wallet_address=0x1655b28425454362A474c346XXXXXXXXXXXXXXXX email=kazuhiro.tanemura@gmail.com
Migrated: wallet_address=0x45cCCB4d28F919CBF1552001XXXXXXXXXXXXXXXX email=None
Migrated: wallet_address=0x8E89D289BE55486ee04A2DF9XXXXXXXXXXXXXXXX email=None
Migrated: wallet_address=0x342827bafce38f23c917e676XXXXXXXXXXXXXXXX email=tanemanjp@yahoo.co.jp
Migrated: wallet_address=0xee512b41a51896d22abe208dXXXXXXXXXXXXXXXX email=None
Migrated: wallet_address=0xDDCB10B297fAdCE5B43FdfcFXXXXXXXXXXXXXXXX email=None
```

## django SECRET_KEY 再作成

```
/app # ./manage.py shell
>>> from django.core.management.utils import get_random_secret_key
>>> get_random_secret_key()
```
