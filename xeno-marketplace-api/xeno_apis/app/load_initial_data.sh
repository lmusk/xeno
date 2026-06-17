#!/bin/sh

# 初期データをDBに投入

/app/manage.py loaddata api_key_initial
/app/manage.py loaddata token_initial
/app/manage.py loaddata nft_type_initial
/app/manage.py loaddata system_constraint_initial
/app/manage.py loaddata token_withdrawal_fee_initial
/app/manage.py loaddata network_initial
/app/manage.py loaddata allowed_signup_domain_initial
