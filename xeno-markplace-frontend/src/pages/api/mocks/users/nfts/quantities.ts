import type { NextApiRequest, NextApiResponse } from 'next'
import { sleep } from "@api/utils/common";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (!req.headers.authorization) {
    return res.status(401).json({ message: 'Unauthorized Access' })
  }
  // await sleep(7000)

  res.status(200).json({
    "data": [
      {
        "nft_type_id": 1,
        "nft_type_code": "CHARACTER",
        "quantity": 30
      },
      {
        "nft_type_id": 2,
        "nft_type_code": "WEAPON",
        "quantity": 12
      },
      {
        "nft_type_id": 3,
        "nft_type_code": "CHARM",
        "quantity": 3
      },
      {
        "nft_type_id": 4,
        "nft_type_code": "SKIN",
        "quantity": 50
      },
      {
        "nft_type_id": 5,
        "nft_type_code": "NFT-ART",
        "quantity": 15
      },
      {
        "nft_type_id": 6,
        "nft_type_code": "NFT-BOX",
        "quantity": 100
      }
    ]
  })
}
