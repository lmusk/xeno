import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  res.status(200).json({
    "auth_token": "xxxxxxxxxxxxxxxxxxxx",
    "user": {
      "wallet_address": "0xab77357342Cd39Dc135d68c5d8C826B5935Ddb16",
      "name": "xeno",
      "email": "xeno@localhost",
      "login_enabled": true,
      "withdraw_enabled": true,
      "user_status": "active",
      "id": "2732e5ff218e4bdf919f1bcd53afdadf",
      "gxe_partner": false,
      "official_user": false
    }
  })
}
