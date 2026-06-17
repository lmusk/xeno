import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') return res.status(404).json({})

  res.status(200).json(
    [
      {
        'label': 'スペシャルスキル',
        'description': 'スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明',
        'image': '',
        id: 1
      },
      {
        'label': 'スペシャルスキル',
        'description': 'スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明',
        'image': '',
        id: 2
      },
      {
        'label': 'スペシャルスキル',
        'description': 'スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明',
        'image': '',
        id: 3
      }
    ]
  )
}
