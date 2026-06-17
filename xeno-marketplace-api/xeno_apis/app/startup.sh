#!/bin/sh
set -e
PROJECT_NAME=$1

# 翻訳ファイルコンバイル
python /app/manage.py compilemessages

# 環境変数のAPP_ENVの値がdevの時はrunserverを、以外はgunicornを実行します
if [ "$APP_ENV" = "dev" ]
then
    # 別のJOBにmigrate実施
    #python /app/manage.py migrate
    if [ -z "$RUNSERVER" ] || [ $(echo -n "$RUNSERVER" | tr "[:upper:]" "[:lower:]") != "false" ]
    then
        #調査のために、起動しない
        python /app/manage.py runserver 0.0.0.0:8000
        #python3
    else
        python3
    fi
else
    # gunicornを起動させる時はプロジェクト名を指定します
    gunicorn "${PROJECT_NAME}".wsgi:application --bind 0.0.0.0:8000 --timeout 600
fi
