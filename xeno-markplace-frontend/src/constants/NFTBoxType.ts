
export interface INFTBoxType {
  id: number,
  code: string,
  image: string
}
export const NFTBoxType = {
  NONE: {
    id: 0,
    code: "NONE",
    image: ""
  },
  XENO: {
    id: 1,
    code: "XENO",
    image: "https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101001.png"
  },
  WEAPON: {
    id: 4,
    code: "WEAPON",
    image: "https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101002.png"
  },
  CHARM: {
    id: 5,
    code: "CHARM",
    image: "https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101003.png"
  }
};
export const getNFTBoxType = (index?: number): INFTBoxType => {
  const item: any = Object.entries(NFTBoxType)
    .find(([key, value]) => value.id === index)
  return item?.[1];
};
