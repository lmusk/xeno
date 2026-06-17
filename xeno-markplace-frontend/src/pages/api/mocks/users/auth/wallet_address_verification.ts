import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  res.status(200).json({
    "verification_code": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiMDI0NGJjZWM2OTE3NGI0NzkxM2RmYmQyZTA3NzU1NzEiLCJleHAiOjE2ODA4ODI5NTIsIm5vbmNlIjoiM2ZlZDVkMDM0YTBmNDk0YmI2MzE3MjExMWU2OTE1NWQifQ.53BtspadtHMGK_AhmsUf76T3ZDaVvs9qmI1Jc6ckdYY"
  })
}
