interface INftItem {
  id: number
  serial: string
  nftTypeId: number
  owner: string
  ipfsImageUri: string
  withdrawToken: string,
  withdrawPrice: number
  name: string
  status: string
  description: string
  metadataUri: string
  nftTokenId: number
  referenceId: number
  localImageUri1: string
  localImageUri2: string
  isNft: boolean
  serialId: string
  userTreasureChestId: number
  boxType: number
  boxExpireTime: string,
  purchasedAt: Date,
  createdAt: Date
}
