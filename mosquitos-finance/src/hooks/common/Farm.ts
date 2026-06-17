import { Decimal } from '@animeswap.org/v1-sdk'
export interface UserInfo {
  depositAmount: Decimal,
  pendingReward: Decimal
}
export interface Farm {
  APY: Decimal,
  coinX: string
  coinY: string
  curveType: string
  lpStaked: string
  lpAddress: string
  depositFee: number
  multiplier: number
  userInfo: UserInfo | undefined
  isStakingPool?: boolean
}