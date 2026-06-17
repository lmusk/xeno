#!/bin/sh

# データベースをクリアして、マイグレーションファイルを作り直します。
#
# 1. 全てのテーブルを削除
# 2. migrationesファイルを全て削除
# 3. makemigrations
# 4. migrate
# 5. 初期データ投入

DROP_TABLES=$(
    echo "SHOW TABLES;" | \
        mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASSWORD" $DB_NAME -N -s | \
        sed 's/^\(.*\)/DROP TABLE \1;/'
)

echo "SET FOREIGN_KEY_CHECKS=0; $DROP_TABLES; SET FOREIGN_KEY_CHECKS=1;" | \
    mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASSWORD" $DB_NAME

rm -rf /app/apps/portal_api/migrations/*

/app/manage.py makemigrations portal_api
/app/manage.py migrate

/app/load_initial_data.sh
