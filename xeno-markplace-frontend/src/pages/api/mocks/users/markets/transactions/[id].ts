import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  const { id } = req.query
  res.status(200).json({
    "id": parseInt(id as string),
    "division": "DEPOSIT",
    "nft_listing_id": 1234567890,
    "nft_id": "0x0123456789abcdef123456789abcdef123456789abcdef",
    "nft_type_id": 1,
    "name": "string",
    "description": "string",
    "seller_user_id": 1234,
    "buyer_user_id": 1234,
    "price": 1.1234,
    "royalties": 0.01,
    "royalty_id": 1,
    "trade_fee": 0.01,
    "trade_fee_id": 1,
    "tx_hash": "0x0123456789abcdef123456789abcdef123456789abcdef",
    "status": 1,
    "created_at": "2023-01-18T19:59:31.273Z"
  })
}
