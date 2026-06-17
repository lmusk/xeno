
export interface INFTType {
  id: number,
  code: string,
  icon: string
}
export const NFTType = {
  NONE: {
    id: 0,
    code: "NONE",
    icon: "/img/category-icon/icon_xeno.png"
  },
  XENO: {
    id: 1,
    code: "XENO",
    icon: "/img/category-icon/icon_xeno.png"
  },
  WEAPON: {
    id: 2,
    code: "WEAPON",
    icon: "/img/category-icon/icon_wepon.png"
  },
  CHARM: {
    id: 3,
    code: "CHARM",
    icon: "/img/category-icon/icon_charm.png"
  },
  NFT_BOX: {
    id: 5,
    code: "NFT-BOX",
    icon: "/img/category-icon/icon_nftbox.png"
  },
  NFT_ART: {
    id: 4,
    code: "NFT-ART",
    icon: "/img/category-icon/icon_nftart.png"
  },
  GENESIS: {
    id: 100,
    code: "GENESIS",
    icon: "/img/frame-icon/icon_genesis.png"
  }
};
export const getNFTType = (index?: number): INFTType => {
  const item: any = Object.entries(NFTType)
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
