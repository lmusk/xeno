import http from "./utils/api";
import {Paginate} from "./utils/common";

export interface IMarketTransaction {
  id: number,
  division: string,
  serialId: string,
  nftListingId: number,
  nftId: string,
  nftTypeId: number,
  name: string,
  description: string,
  sellerUserId: number,
  buyerUserId: number,
  price: number,
  tokenCode: number,
  royalties: number,
  royaltyId: number,
  tradeFee: number,
  tradeFeeId: number,
  txHash: string,
  status: number,
  createdAt: string
  tokenId: number
}

export interface ITransactionPageRequest {
  division?: string,
  from?: string,
  to?: string,
  page?: number,
  pageSize?: number
}

export const userMarketApi = {
  getTransactions(params: ITransactionPageRequest): Promise<Paginate<IMarketTransaction>> {
    return http.get('/users/markets/transactions', {params: params});
  },

  getTransactionDetail(params: { id: string }): Promise<IMarketTransaction> {
    return http.get(`/users/markets/transactions/${params.id}`);
  },
}
