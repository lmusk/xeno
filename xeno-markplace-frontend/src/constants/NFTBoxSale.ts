
export interface INFTBoxSale {
  kinds: string,
  tokenId: string,
  amount: number,
  startDate: string,
  endDate: string,
  openLimit: number,
  modalImgUrl: string,
}
export interface ISaleTerm {
  startDate: string,
  endDate: string,
}

export const NFTBoxSale: INFTBoxSale[] = [
  {
    kinds: "XENO",
		tokenId: "1",
		amount: 5000,
    startDate: '2023/06/28 18:30',
		endDate: '2023/07/05 18:00',
		openLimit: 7,
    modalImgUrl: 'https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101001.png',
  },  
  {
    kinds: "CHARM",
    tokenId: "1",
    amount: 5000,
    startDate: '2023/07/05 18:30',
		endDate: '2023/07/12 18:00',
		openLimit: 7,
    modalImgUrl: 'https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101003.png',
  },
  {
    kinds: "WEAPON",
    tokenId: "1",
    amount: 5000,
    startDate: '2023/07/12 18:30',
		endDate: '2023/07/19 18:00',
		openLimit: 7,
    modalImgUrl: 'https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101002.png',
  },
];

export const SaleTerm: ISaleTerm[] = [
  {
    startDate: '2023/08/01 15:00:00',
		endDate: '2023/08/15 19:00:00',
  },
];
