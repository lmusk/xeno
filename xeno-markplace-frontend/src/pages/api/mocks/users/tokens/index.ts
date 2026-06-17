import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  res.status(200).json(
    [
      {
        "id": 1,
        "token_code": "GXE",
        "total_amount": 100.0,
        "credit_card_buy_amount": 0.0,
        "crypto_buy_amount": 0.0,
        "ios_charge_amount": 0.0,
        "android_charge_amount": 0.0,
        "earn_bonus_amount": 0.0,
        "earn_amount": 10.0
      },
      {
        "id": 2,
        "token_code": "UXE",
        "total_amount": 400.0,
        "credit_card_buy_amount": 0.0,
        "crypto_buy_amount": 0.0,
        "ios_charge_amount": 100.0,
        "android_charge_amount": 300.0,
        "earn_bonus_amount": 0.0,
        "earn_amount": 0.0
      },
      {
        "id": 4,
        "token_code": "EPOp",
        "total_amount": 20.0,
        "credit_card_buy_amount": 0.0,
        "crypto_buy_amount": 0.0,
        "ios_charge_amount": 0.0,
        "android_charge_amount": 0.0,
        "earn_bonus_amount": 0.0,
        "earn_amount": 10.0
      }
    ]
  )
}
