import http from "./utils/api";
import {Paginate} from "./utils/common";

export interface ITokenTransaction {
  id: number,
  division: string,
  tokenId: number,
  tokenCode: string,
  amount: number,
  source: string,
  txHash: string,
  chainId: number,
  requestedAt: string,
  withdrawFee: number,
  withdrawDivision: string,
  status?: string,
  depositStatus?: string,
  withdrawStatus?: string,
  createdAt: string
  jpyAmount?: number
  paymentMethod?: string
  convertRate: number
  tokenSymbol?: string
  tokenAmount: number
}

export interface IToken {
  id: number,
  tokenCode: string,
  totalAmount: number,
  earnAmount: number,
  creditCardBuyAmount: number,
  cryptoBuyAmount: number,
  iosChargeAmount: number,
  androidChargeAmount: number,
  earnBonusAmount: number
}

export interface ITokenTransactionPageRequest {
  division?: string,
  from?: string,
  to?: string,
  page?: number,
  page_size?: number
}

export interface INftCharacterPage {
  nfts: any[]
  total: number
  page: number
  pageSize: number
}

export interface IImportNftPage {
  nfts: any[]
}

export const userTokenApi = {
  getTokenTransactionPage(params: ITokenTransactionPageRequest): Promise<Paginate<ITokenTransaction>> {
    return http.get('/users/tokens/transactions', {params});
  },

  getTokens(): Promise<IToken[]> {
    return http.get('/users/tokens')
  },

  useToken(params: {gameUserId?: number, commonUserId: string, tokenId: string, amount: number, platformId: number}): Promise<any> {
    return http.post('/users/tokens/use', params)
  },
  
  withdrawToken(params: {networkId: number, tokenId: number, pointAmount: number, tokenAmount: number}): Promise<any> {
    return http.post('/users/tokens/withdraw', params)
  },

  deleteWithdrawToken(params: {id: number}): Promise<any> {
    return http.delete('/users/tokens/withdraw', {params: params.id});
  },
  getImportNft(params: {data: string}): Promise<any> {
    return http.get('/users/auth/nft-import');
  }
}
