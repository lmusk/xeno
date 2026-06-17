import type {NextApiRequest, NextApiResponse} from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (!req.headers.authorization) {
    return res.status(401).json({message: 'Unauthorized Access'})
  }

  res.status(200).json({
    "total": 123,
    "page": 3,
    "total_pages": 10,
    "page_size": 100,
    "data": [
      {
        "id": 15,
        "division": "Deposit",
        "nft_token_id": "111",
        "name": "string",
        "description": "string",
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789abcdef",
        "status": 'Processing',
        "created_at": "2023-01-18T19:59:31.273Z"
      },
      {
        "id": 14,
        "division": "Withdraw",
        "nft_token_id": "908",
        "name": "string",
        "description": "string",
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789poiuyt",
        "status": 'Success',
        "created_at": "2023-01-11T19:59:31.273Z"
      },
      {
        "id": 13,
        "division": "Payment",
        "nft_token_id": "1908",
        "name": "string",
        "description": "string",
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789qwerty",
        "status": 'Failed',
        "created_at": "2023-01-01T19:59:31.273Z"
      },
      {
        "id": 12,
        "division": "Deposit",
        "nft_token_id": "108",
        "name": "string",
        "description": "string",
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789abcdef",
        "status": 'Processing',
        "created_at": "2023-01-18T19:59:31.273Z"
      },
      {
        "id": 11,
        "division": "Withdraw",
        "nft_token_id": "678",
        "name": "string",
        "description": "string",
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789poiuyt",
        "status": 'Success',
        "created_at": "2023-01-11T19:59:31.273Z"
      },
      {
        "id": 10,
        "division": "Payment",
        "nft_token_id": "1102",
        "name": "string",
        "description": "string",
        "tx_hash": "0x0123456789abcdef123456789abcdef123456789qwerty",
        "status": 'Failed',
        "created_at": "2023-01-01T19:59:31.273Z"
      }
    ]
  })
}
