import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') return res.status(404).json({})

  res.status(200).json(
  {
    "total": 123,
    "page": 3,
    "total_pages": 10,
    "page_size": 100,
    "data": [
      {
        "id": 10,
        "name": "Name",
        "nft_type_id": 1,
        "reference_id": 1234,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_path": "http://arweave.xxxxxxxxxx/",
        "local_image_url1": "http://xxx.cloudfront.net/xxx",
        "local_image_url2": "http://xxx.cloudfront.net/xxx",
        "nft_token_id": 123456,
        "status": "OPEN",
        "is_nft": true
      }
  ]
  })
}
