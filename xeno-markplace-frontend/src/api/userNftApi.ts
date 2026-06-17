import http from "./utils/api";
import { Paginate } from "@api/utils/common";
import { INFTType, NFTType } from "@constants/NFTType";

export interface UserNft {
  total: number;
  page: number;
  totalPages: number;
  pageSize: number;
  data: INftItem[];
}

export interface UserNFTTransactionItem {
  depositId?: number
  withdrawId?: number
  tradeId?: number
  saleId?: number
  type: string
  route?: string
  status: string
  txHash?: string
  chainId?: number
  amount?: number
  token?: string
  nftTokenId?: string
  createdAt: string
}

export interface UserNftTransactionId {
  id: number;
  division: string;
  nftId: number;
  name: string;
  description: string;
  txHash: string;
  status: string;
  createdAt: string;
}

export interface NftQuantity {
  data: NftQuantityItem[];
}

export interface NftQuantityItem {
  nftTypeId: number;
  nftTypeCode: string;
  quantity: number;
}

export interface NftSaleHistoryItem {
  amount: number;
  id: number;
  paymentMethod: string;
  networkChainId: number;
  purchaseTime: string;
  saleName: string;
  status: string;
  tokenCode: string;
  txHash: string;
}

export interface NftSaleHistories {
  data: NftSaleHistoryItem[];
}

export const userNftApi = {
  postWithdrawNFT(params: { nftId: number}): Promise<any> {
    return http.post("users/nfts/withdraw", {
        nft_id: params.nftId,
    });
  },

  getUserNFTs(params: { nftType: INFTType, page: number, pageSize: number }): Promise<UserNft> {
    return http.get("/users/nfts", {
      params: {
        nft_type_id: params.nftType.id,
        page: params.page,
        page_size: params.pageSize
      }
    });
  },

  getUserNftTransactions(params: { division?: string, from?: string, to?: string, page?: number, page_size?: number })
    : Promise<Paginate<UserNFTTransactionItem>> {
    return http.get("/users/nfts/transactions", {
      params
    });
  },

  getUserNftTransactionId(params: { id: string }): Promise<UserNftTransactionId> {
    return http.get(`/users/nfts/transactions/${params.id}`);
  },

  getUserNftQuantities(): Promise<NftQuantity> {
    return http.get("/users/nfts/quantities");
  },
  getImportNft(data: string): Promise<any> {
    return http.get("/users/nfts/nft-import");
  },
  getNftSaleHistories(params: { page: number, pageSize: number }): Promise<NftSaleHistories> {
    return http.get("users/nfts/sale_purchase_histories", {
      params: {
        page: params.page,
        page_size: params.pageSize
      }
    });
  }
};
