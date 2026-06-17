import http from "./utils/api";
import {Paginate} from "./utils/common";
import qs from "qs";

export type MarketNFTStatus =
  'CLOSE' | 'OPEN' | 'LISTING' | 'PURCHASE_PROCESSING' | 'WITHDRAW_PROCESSING' | 'WITHDRAW'

export interface MarketNFTCharacter {
  id: number
  
  name: string
  nftId: number
  serial: string
  nftTypeId: number
  ownerUserId: string
  ipfsImagePath: string
  localImageUri1: string
  localImageUri2: string
  status: MarketNFTStatus
  details: any
  sellingPrice: number
  serialId: string
  updatedAt: Date;
  
}

export interface IItemSkill {
  passiveSkillsEn: IItem[],
  passiveSkillsJp: IItem[]
}
export interface IItem {
  nameEn: string
  nameJp: string
  description: string
  image: string
  passiveId: number
}

export interface ICharmItem {
  nameEn: string
  nameJp: string
  charmSetId: number
}

export interface IItemSpecialSkill {
  passiveSkillsEn: IItemSpecial[]
}

export interface IItemSpecial {
  nameEn: string
  nameJp: string
  bindSkillCardId: number
  unitClass: number
}

export interface MarketNFTWeapon {
  id: number
  nftId: number
  serial: string
  nftTypeId: number
  ownerUserId: string
  ipfsImagePath: string
  localImageUri1: string
  localImageUri2: string
  status: MarketNFTStatus
  details: any
  sellingPrice: number
  serialId: string

}

export interface MarketNFTCharm {
  id: number
  nftId: number
  serial: string
  nftTypeId: number
  ownerUserId: string
  ipfsImagePath: string
  localImageUri1: string
  localImageUri2: string
  status: MarketNFTStatus
  details: any
  sellingPrice: number
  serialId: string
}

export interface MarketNFTArt {
  id: number
  nftId: number
  serial: string
  nftTypeId: number
  ownerUserId: string
  ipfsImagePath: string
  localImageUri1: string
  localImageUri2: string
  status: MarketNFTStatus
  details: any
  sellingPrice: number
  serialId: string
  name: string
}

export interface MarketNFTSkin {
  id: number
  nftId: number
  serial: string
  nftTypeId: number
  ownerUserId: number
  ipfsImagePath: string
  localImagePath: string
  status: MarketNFTStatus
  sellingPrice: number

}
export interface IMarketNFTCharacterParams {
  page: number
  pageSize?: number
  priceMin?: number
  priceMax?: number
  class?: string[]
  rarity?: string[]
  specialCollaboration?: string[]
  levelMin?: number
  levelMax?: number
  reality?: number
  rankMin?: number
  rankMax?: number
  passiveSkill?: number[]
  specialSkill?: number[]
  hpMin?: number
  hpMax?: number
  atkMin?: number
  atkMax?: number
  spdMin?: number
  spdMax?: number
  earnLevelMin?: number
  earnLevelMax?: number
  remainEarnMin?: number
  order?: string
  passiveSkillLevelMin?: number
  passiveSkillLevelMax?: number
  specialSkillLevelMin?: number
  specialSkillLevelMax?: number
}

export interface IMarketNFTWeaponParams {
  page: number,
  pageSize?: number,
  priceMin?: number
  priceMax?: number
  class?: string[]
  rarity?: string[]
  effect?: number[]
  levelMin?: number
  reality?: number
  series?: number
  order?: string

}

export interface IMarketNFTCharmParams {
  page: number,
  pageSize?: number,
  priceMin?: number
  priceMax?: number
  levelMin?: number
  rarity?: string[]
  parts?: string[]
  series?: number[]
  order?: string

}

export interface IMarketNFTArtParams {
  page: number,
  pageSize?: number,
  priceMin?: number
  priceMax?: number
  rarity?: number[]
  head?: number[]
  face?: number[]
  eye?: number[]
  order?: string

}

export interface IMarketNFTSkinParams {
  page: number,
  pageSize: number,
  priceMin: number
  priceMax: number
  class: string
  order?: string

}
export const marketNftSearchApi = {

  getMarketNFTCharacters(params: IMarketNFTCharacterParams): Promise<Paginate<MarketNFTCharacter>> {
    const url = '/markets/nfts/characters'
    return http.get(url, {
      params: params,
      paramsSerializer: {
        serialize: params => qs.stringify(params, {arrayFormat: "repeat"})
      }
    })
  },

  getMarketNFTWeapons(params: IMarketNFTWeaponParams): Promise<Paginate<MarketNFTWeapon>> {
    const url = '/markets/nfts/weapons'
    return http.get(url, {
      params: params,
      paramsSerializer: {
        serialize: params => qs.stringify(params, {arrayFormat: "repeat"})
      }
    })
  },

  getMarketNFTCharms(params: IMarketNFTCharmParams): Promise<Paginate<MarketNFTCharm>> {
    const url = '/markets/nfts/charms'
    return http.get(url, {
      params: params,
      paramsSerializer: {
        serialize: params => qs.stringify(params, {arrayFormat: "repeat"})
      }
    })
  },

  getMarketNFTArts(params: IMarketNFTArtParams): Promise<Paginate<MarketNFTArt>> {
    const url = '/markets/nfts/arts'
    return http.get(url, {
      params: params,
      paramsSerializer: {
        serialize: params => qs.stringify(params, {arrayFormat: "repeat"})
      }
    })
  },

  getMarketNFTSkins(params: IMarketNFTSkinParams): Promise<Paginate<MarketNFTSkin>> {
    const url = '/markets/nfts/skins'
    return http.get(url, {
      params: params
    })
  },
  getSpecialSkill(): Promise<IItemSpecial[]> {
    const url = '/markets/nfts/characters/special_skills'
    return  http.get(url)
  },
  getPassiveSkill(): Promise<IItem[]> {
    const url = '/markets/nfts/characters/passive_skills'
    return  http.get(url)
  },
  getSeries(): Promise<ICharmItem[]> {
    const url = '/markets/nfts/charms/series'
    return  http.get(url)
  },
  getSkillCard(): Promise<IItem[]> {
    const url = '/markets/nfts/weapons/skills'
    return  http.get(url)
  }
}
