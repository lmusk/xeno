import http from "./utils/api";

export interface ICostOpenNFTBox {
  tokenId: number,
  tokenCode: string,
  price: number
}

export const userNFTBoxApi = {
  getCostOpenNFTBox(params: { nftId: number, gameUserId?: number, userTreasureChestId?: number }): Promise<ICostOpenNFTBox[]> {
    return http.get(`/users/nfts/openbox`, {
      params
    });
  },

  openNFTBox(params: { nftId: number, gameUserId?: number, userTreasureChestId?: number }): Promise<INftItem> {
    return http.post(`/users/nfts/openbox`, params);
  }
};
