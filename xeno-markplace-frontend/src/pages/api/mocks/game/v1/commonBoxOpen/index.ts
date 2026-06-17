import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  console.log(req.body);

  if (req.method !== 'POST') return res.status(404).json({})

  res.status(200).json(
    {
      "status": 0,
      "nft_token_id": 15734,
    }
  )
}
