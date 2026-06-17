import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') return res.status(404).json({})

  const { page } = req.query
  const pageSize = req.query['page_size']

  res.status(200).json({
    "total": 123,
    "page": parseInt(page as string),
    "total_pages": 10,
    "page_size": parseInt(pageSize as string),
    "data": [
      {
        "id": 1,
        "serial": "3/100",
        "nft_type_id": 1,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_path": "http://arweave.xxxxxxxxxx",
        "local_image_path": "http://s3.xxxxxxxxxx",
        "status": "OPEN"
      },
      {
        "id": 2,
        "serial": "3/100",
        "nft_type_id": 2,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_path": "http://arweave.xxxxxxxxxx",
        "local_image_path": "http://s3.xxxxxxxxxx",
        "status": "OPEN"
      },
      {
        "id": 3,
        "serial": "3/100",
        "nft_type_id": 3,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_path": "http://arweave.xxxxxxxxxx",
        "local_image_path": "http://s3.xxxxxxxxxx",
        "status": "OPEN"
      },
      {
        "id": 4,
        "serial": "3/100",
        "nft_type_id": 4,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_path": "http://arweave.xxxxxxxxxx",
        "local_image_path": "http://s3.xxxxxxxxxx",
        "status": "OPEN"
      }
    ]
  })
}
