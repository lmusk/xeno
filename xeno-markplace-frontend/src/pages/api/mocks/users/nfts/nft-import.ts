import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  res.status(200).json({
    "nfts": [
      {
        "image": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "name": "Genesis Xeno",
      },
      {
        "image": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "name": "Genesis Xeno",
      },
      {
        "image": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "name": "Genesis Xeno",
      },
      {
        "image": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "name": "Genesis Xeno",
      }
    ]
  })
}
