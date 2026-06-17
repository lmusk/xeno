import type {NextApiRequest, NextApiResponse} from 'next'

type Data = {
  'onetime_token': string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  res.status(200).json({"onetime_token": "b5d180c7-6403-4c90-8301-4a054e7e05bd"})
}
