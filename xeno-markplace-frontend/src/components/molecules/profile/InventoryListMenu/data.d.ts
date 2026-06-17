import {NftQuantity, NftQuantityItem} from "@api/userNftApi";
import { INFTType } from "@constants/NFTType";

export interface NFTTypeItem{
  id: number,
  name: string,
  auction_nfts_count: number,
  status: number,

  [key:string]: any
}

 interface INftItem  {
  id: number
  serial: string
  nftType: string
  ownerUserId: string
  ipfsImagePath: string
  localImagePath: string
  withdrawToken: string,
  withdrawPrice: number
  name: string
  status: string
};

export interface ITableNftData {
  nfts: INftItem[]
}

export interface Props {
  handlePageClick:(index: number, type: INFTType) => void,
  loading?: boolean,
  items: NftQuantityItem[],

  // activeCode: INFTType
}
