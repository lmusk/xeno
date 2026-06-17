import type {NextApiRequest, NextApiResponse} from 'next'
import { sleep } from "@api/utils/common";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') return res.status(404).json({})

  const { nftId } = req.query
  // await sleep(3000)

  res.status(200).json({
    "id": parseInt(nftId as string),
    "serial": "3/100",
    "nft_type_id": 1,
    "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
    "name": "NFT NAME",
    "description": "Description",
    "ipfs_image_path": "http://arweave.xxxxxxxxxx",
    "local_image_path": "http://s3.xxxxxxxxxx",
    "status": "OPEN"
  })
}
