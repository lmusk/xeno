import type { NextApiRequest, NextApiResponse } from 'next'
import { sleep } from "@api/utils/common";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  if (!req.headers.authorization) {
    return res.status(401).json({ message: 'Unauthorized Access' })
  }
  const page = req.query['page'] || '1'
  const pageSize = req.query['pageSize'] || '4'
  if(Number(page) > 3) { // @ts-ignore
    res.status(200).json({
      "total": 8,
      "page": 5,
      "total_pages": 2,
      "page_size": pageSize,
      "data": []
    });
    return;
  }
  // await sleep(5000)
  res.status(200).json({
    "total": 8,
    "page": page,
    "total_pages": 2,
    "page_size": pageSize,
    "data": [
      {
        "id": (1 + Number(page) * Number(pageSize) ),
        "serial": "3/100",
        "nft_type_id": 1,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_uri": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "local_image_uri2": "/img/xeno-plate@1x.png",
        "status": "OPEN"
      },
      {
        "id": (2 + Number(page) * Number(pageSize)),
        "serial": "3/100",
        "nft_type_id": 1,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_uri": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "local_image_uri2": "/img/xeno-plate@1x.png",
        "status": "OPEN"
      },
      {
        "id": (3 + Number(page) * Number(pageSize)),
        "serial": "3/100",
        "nft_type_id": 1,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_uri": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "local_image_uri2": "/img/xeno-plate@1x.png",
        "status": "OPEN"
      },
      {
        "id": (4 + Number(page) * Number(pageSize)),
        "serial": "3/100",
        "nft_type_id": 1,
        "owner_user_id": "c6f0611ba1d84aefbab48a54854ad734",
        "ipfs_image_uri": "https://i.postimg.cc/HnfS6dyS/genesis.png",
        "local_image_uri2": "/img/xeno-plate@1x.png",
        "status": "OPEN"
      }
    ]
  })
}
