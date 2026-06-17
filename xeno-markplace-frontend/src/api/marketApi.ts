import http from "./utils/api";
import {Paginate} from "./utils/common";
import { INFTType } from "@constants/NFTType";

export type MarketNFTStatus =
  'CLOSE' | 'OPEN' | 'LISTING' | 'PURCHASE_PROCESSING' | 'WITHDRAW_PROCESSING' | 'WITHDRAW'

export interface MarketNFT {
  id: number
  nftId: number
  tokenId: number
  sellingPrice: number
  ownerUserId: number
  status: MarketNFTStatus
  createdAt: string
  updatedAt: string
}

export interface IMarketNFTsParams {
  page: number,
  pageSize: number,
  nftType: INFTType
}
export interface IPostSellNFTParams {
  nftId: number,
  sellingPrice: number
}
export interface IPutSellNFTParams {
  nftId: number,
  sellingPrice: number
}
export interface IDeleteSellNFTParams {
  nftId: number
}
export const marketApi = {

  postSellNFT(params: IPostSellNFTParams): Promise<string> {
    const url = `/markets/nfts/${params.nftId}/sell`
    return http.post(url, {
      selling_price: params.sellingPrice
    })
  },

  putSellNFT(params: IPutSellNFTParams): Promise<string> {
    const url = `/markets/nfts/${params.nftId}/sell`
    return http.put(url, {
      selling_price: params.sellingPrice
    })
  },

  deleteSellNFT(params: IDeleteSellNFTParams): Promise<string> {
    const url = `/markets/nfts/${params.nftId}/sell`
    return http.delete(url)
  },

}
