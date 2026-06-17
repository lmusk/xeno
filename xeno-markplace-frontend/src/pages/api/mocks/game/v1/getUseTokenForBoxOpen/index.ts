import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  console.log(req.body);

  if (req.method !== 'POST') return res.status(404).json({})

  res.status(200).json(
    [
      {
        "token_id": 1,
        "token_code": "GXE",
        "price": 2000.0 // decimal
      },
      {
        "token_id": 2,
        "token_code": "UXE",
        "price": 1000.0 // decimal
      }
    ]
  )
}
