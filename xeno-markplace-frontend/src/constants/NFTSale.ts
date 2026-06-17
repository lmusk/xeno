
export interface SaleInfo {
  userId: string;
  nftId: number;
  sellingPrice: number;
  imageUri1?: string;
  saleFlag: boolean;
  title: string;
  lineUp: string;
  notice: string;
  isBonus: boolean;
  nftListCount:number;
  nft_sale_package_id:number;
}

export const saleInfo: SaleInfo[] = [
  {
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 130,
    saleFlag: true,
    title: "ヒカルガチャ 1回",
    lineUp: "獲得内容：XENO 1体",
    notice: "※10%の確率でヒカルXENO（サムライ）\n※ヒカル以外のXENOはクラスランダム",
    isBonus: false,
    nftListCount:1,
    nft_sale_package_id:15,
  }, {
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 1300,
    saleFlag: true,
    title: "ヒカルガチャ 10連",
    lineUp: "獲得内容：XENO 10体",
    notice: "※確率でヒカルGENESIS 5（サムライ）",
    isBonus: true,
    nftListCount:10,
    nft_sale_package_id:16,
  }
]

export const braveSaleInfo: SaleInfo[] = [
  {
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 130,
    saleFlag: true,
    title: "ヒカルガチャ 1回",
    lineUp: "獲得内容：XENO 1体",
    notice: "※10%の確率でヒカルXENO（サムライ）\n※ヒカル以外のXENOはクラスランダム",
    isBonus: false,
    nftListCount:1,
    nft_sale_package_id:20,
  }, {
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 390,
    saleFlag: true,
    title: "ヒカルガチャ 10連",
    lineUp: "獲得内容：XENO 10体",
    notice: "※確率でヒカルGENESIS 5（サムライ）",
    isBonus: false,
    nftListCount:10,
    nft_sale_package_id:21,
  },{
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 1300,
    saleFlag: true,
    title: "ヒカルガチャ 1回",
    lineUp: "獲得内容：XENO 1体",
    notice: "※10%の確率でヒカルXENO（サムライ）\n※ヒカル以外のXENOはクラスランダム",
    isBonus: true,
    nftListCount:1,
    nft_sale_package_id:22,
  },{
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 1300,
    saleFlag: true,
    title: "ヒカルガチャ 1回",
    lineUp: "獲得内容：XENO 1体",
    notice: "※10%の確率でヒカルXENO（サムライ）\n※ヒカル以外のXENOはクラスランダム",
    isBonus: true,
    nftListCount:1,
    nft_sale_package_id:23,
  },{
    userId:"88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 1234567,
    sellingPrice: 1300,
    saleFlag: true,
    title: "ヒカルガチャ 1回",
    lineUp: "獲得内容：XENO 1体",
    notice: "※10%の確率でヒカルXENO（サムライ）\n※ヒカル以外のXENOはクラスランダム",
    isBonus: true,
    nftListCount:1,
    nft_sale_package_id:24,
  }
]
