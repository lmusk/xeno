export interface IUserAccount {
  userId?: string
  isPartner?: boolean
  username?:string
  email?: string
  walletAddress: string
  hasPaymentCard?: boolean
}

export interface IProps {
  data: IUserAccount
}
