import { NFTDetail } from "./nftApi";
import http from "./utils/api";

export interface IPack {
  id: number;
  nft_sale_package_id: number;
  balance: number;
}
export interface IPackNft {
  id: number;
  ticketId: number;
  balance: number;
}

export interface ISaleRankings {
  [key:string]: Array<{
    userId: string;
    totalPrice: number;
    lastPurchaseDate: string;
  }>;
}

export const userPackApi = {
  getPrice(params: { nftSalePackageId: number }): Promise<IPack> {
    return http.get("/markets/nfts/package/price", {
      params,
    });
  },

  getPackageContentBalance(params: { nftSalePackageContentId: number }): Promise<number> {
    return http.get("/markets/nfts/package/balance", {
      params,
    });
  },

  getPackagePurchaseRanking(): Promise<ISaleRankings> {
    return http.get("/markets/nfts/package/ranking");
  },

  buyPack(params: { nftSalePackageId: number }): Promise<NFTDetail[]> {
    return http.post(`markets/nfts/package/purchase`, params);
  },
};
