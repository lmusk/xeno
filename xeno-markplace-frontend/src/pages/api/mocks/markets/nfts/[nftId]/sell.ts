import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST' && req.method !== 'PUT' && req.method !== 'DELETE') {
    return res.status(404).json({})
  }

  if (!req.headers.authorization) {
    return res.status(401).json({message: 'Unauthorized Access'})
  }

  res.status(req.method === 'POST' ? 201: 204).json({message: 'success'})
}
