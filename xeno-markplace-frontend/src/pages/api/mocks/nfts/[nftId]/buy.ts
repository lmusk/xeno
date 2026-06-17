import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') return res.status(404).json({})

  if (!req.headers.authorization) {
    return res.status(401).json({message: 'Unauthorized Access'})
  }

  res.status(201).json({message: 'success'})
}
