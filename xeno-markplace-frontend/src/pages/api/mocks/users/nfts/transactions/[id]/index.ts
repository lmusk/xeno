import type { NextApiRequest, NextApiResponse } from 'next'
import { sleep } from "@api/utils/common";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (!req.headers.authorization) {
    return res.status(401).json({ message: 'Unauthorized Access' })
  }
  await sleep(3000)

  res.status(200).json({
    "id": 10,
    "division": "DEPOSIT",
    "nft_id": "0x0123456789abcdef123456789abcdef123456789abcdef",
    "name": "string",
    "description": "string",
    "tx_hash": "0x0123456789abcdef123456789abcdef123456789abcdef",
    "status": 0,
    "created_at": "2023-01-18T19:59:31.273Z"
  })
}
