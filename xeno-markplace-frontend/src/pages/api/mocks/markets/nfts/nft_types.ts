import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') return res.status(404).json({})

  res.status(200).json({
    "data": [
      {
        "nft_type_id": 1,
        "nft_type_code": "CHARACTER"
      },
      {
        "nft_type_id": 2,
        "nft_type_code": "WEAPON"
      },
      {
        "nft_type_id": 3,
        "nft_type_code": "CHARM"
      },
      {
        "nft_type_id": 4,
        "nft_type_code": "SKIN"
      },
      {
        "nft_type_id": 5,
        "nft_type_code": "NFT-ART"
      },
      {
        "nft_type_id": 6,
        "nft_type_code": "NFT-BOX"
      }
    ]
  })
}
