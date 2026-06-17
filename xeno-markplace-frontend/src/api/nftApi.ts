import http from "./utils/api";
import qs from 'qs';

export type NFTStatus =
  "OPEN" | "WITHDRAWING" | "WITHDRAWED" | "LISTING" | "PURCHASING" | "MINTING" | "BURN" | "CLOSE"

export interface NFT {
  id: number;
  nftTokenId: number;
  serial: string;
  nftTypeId: number;
  nftTypeName: string;
  ownerUserId: string;
  name: string;
  description: string;
  ipfsImagePath: string;
  localImagePath: string;
  status: NFTStatus;
}

export interface NFTDetail {
  id: number
  ipfsImageUri: string
  isNft: boolean
  localImageUri1: string
  localImageUri2: string
  metadataUri: string
  name: string
  nftTokenId: number
  nftTypeId: number
  ownerUserId: string
  purchasedAt: Date
  referenceId: number
  sellingPrice: number
  serialId: string
  status: string
  details: Detail
  createdAt: Date
  updatedAt: Date
}

export interface Detail {
  character: CharacterDetail
  weapon: WeaponDetail
  charm: CharmDetail
  art: ArtDetail
}

export interface CharacterDetail {
  nftUnitId: number
  serialId: string
  level: number
  rarity: number
  collaboration: string
  class: number
  classDescription: string
  hp: number
  attack: number
  speed: number
  earn: number
  earnLevel: number
  potential: number
  passiveSkill1: PassiveSkill
  passiveSkill2: PassiveSkill
  passiveReroll: number
  specialSkill: SpecialSkill
  skillCards: SkillCard[]
  gPassiveUnit: number
}

export interface WeaponDetail {
  class: number
  nameEn: string
  nameJp: string
  nftWeaponId: number
  rarity: number
  effects: any
}

export interface CharmDetail {
  nameJp: string
  nameEn: string
  nftCharmId: number
  parts: number
  rarity: number
  effects: Effect[]
  series: Series
  setEffects: SetEffect[]
}

export interface ArtDetail {
  eye: number
  face: number
  head: number
  limited: number
  name: string
  nftArtId: number
  rarity: number
}

export interface PassiveSkill {
  passiveId: number
  nameJp: string
  nameEn: string
  rerollCount: number
  descriptionJp: string
  descriptionEn: string
}

export interface SpecialSkill {
  cost: number
  specialCardId: number
  nameJp: string
  nameEn: string
  specialLevel: number
  descriptionJp: string
  descriptionEn: string
}

export interface SkillCard {
  const: number
  skillCardId: number
  unitClass: number
  nameEn: string
  nameJp: string
  descriptionNameJp: string
  descriptionNameEn: string
}

export interface Effect {
  nameEn: string
  nameJp: string
  descriptionEn: string
  descriptionJp: string
}

export interface SetEffect {
  nameEn: string
  nameJp: string
  descriptionEn: string
  descriptionJp: string
}

export interface Series {
  nameEn: string
  nameJp: string
  passive1: Passive
  passive2: Passive
  passive3: Passive
}

export interface Passive {
  nameEn: string
  nameJp: string
  descriptionEn: string
  descriptionJp: string
}

export interface NFTType {
  nftTypeId: number;
  nftTypeCode: "CHARACTER" | "WEAPON" | "CHARM" | "SKIN" | "NFT-ART" | "NFT-BOX";
}

export const nftApi = {

  getNFTTypes() {
    return http.get('/nfts/nft_types');
  },

  getNFT(params: { nftId: string }): Promise<NFTDetail> {
    return http.get(`/nfts/${params.nftId}`);
  },

  getUserNFT(params: { nftId?: string }): Promise<any> {
    return http.get(`users/nfts/${params.nftId}`);
  },

  getUserNFTGame(params: { nftTypeId?: number, referenceId?: number }): Promise<any> {
    return http.get(`users/nfts/0`, {
      params
    });
  },
  getMarketNFT(params: { nftId: string }): Promise<any> {
    return http.get(`markets/nfts/${params.nftId}`);
  },

  getNFTByTokenIds(params: { nftTokenIds: string[] }): Promise<NFTDetail[]> {
    return http.get(`/nfts`, {
      params: {
        nft_token_id: params.nftTokenIds
      },
      paramsSerializer: {
        serialize: params => qs.stringify(params, {arrayFormat: "repeat"})
      }
    });
  },

  buyNFT(params: {nftId: number, amount: number}): Promise<string> {
    return http.post(`/markets/nfts/${params.nftId}/buy`, {
      price: params.amount
    })
  }

};
