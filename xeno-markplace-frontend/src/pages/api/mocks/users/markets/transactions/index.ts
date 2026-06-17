import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  res.status(200).json({
    "total": 123,
    "page": 3,
    "total_pages": 10,
    "page_size": 100,
    "data": [
      {
        "id": 10,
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
      },
      {
        "id": 11,
        "division": "DEPOSIT",
        "nft_listing_id": 1234567890,
        "nft_id": "0x0123456789abcdef123456789abcdef123456789abcdef",
        "nft_type_id": 1,
        "name": "string",
        "description": "string",
        "seller_user_id": 1234,
        "buyer_user_id": 1234,
        "price": 2.1234,
        "royalties": 0.01,
        "royalty_id": 1,
        "trade_fee": 0.01,
        "trade_fee_id": 1,
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789abcdef",
        "status": 2,
        "created_at": "2023-01-18T19:59:31.273Z"
      },
      {
        "id": 12,
        "division": "WITHDRAW",
        "nft_listing_id": 1234567890,
        "nft_id": "0x0123456789abcdef123456789abcdef123456789abcdef",
        "nft_type_id": 1,
        "name": "string",
        "description": "string",
        "seller_user_id": 1234,
        "buyer_user_id": 1234,
        "price": 3.1234,
        "royalties": 0.01,
        "royalty_id": 1,
        "trade_fee": 0.01,
        "trade_fee_id": 1,
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789abcdef",
        "status": 3,
        "created_at": "2023-01-18T19:59:31.273Z"
      }
    ]
  })
}
