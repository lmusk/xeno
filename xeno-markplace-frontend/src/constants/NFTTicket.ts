
export interface TicketInfo {
  amount: number
  nftListCount: number;
  startDate: string
  endDate: string
  userId: string;
  nftId: number;
  sellingPrice: number;
  imageUri?: string;
  isNftBox: boolean;
}

export const ticketInfo: TicketInfo[] = [
  {
    amount:10,
    nftListCount:1,
    startDate: '2023/07/24 18:30',
    endDate: '2023/08/15 18:30',
    userId: "88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 123456,
    sellingPrice:1,
    imageUri:"https://market-static.project-xeno.com/xeno/wk01_03_02_00_014_00_00000_00000_00000_00000_00000_00000.png",
    isNftBox: false,
  },
  // {
  //   total:10,
  //   startDate: '2023/07/24 18:30',
  //   endDate: '2023/08/15 18:30',
  //   userId: "88110bc2c7624a1eb482c6797bb02c2e",
  //   nftId: 123456,
  //   sellingPrice:1,
  //   imageUri:"https://market-static.project-xeno.com/xeno/wk01_03_02_00_014_00_00000_00000_00000_00000_00000_00000.png",
  //   isNftBox: true,
  // }
]

export const breaveTicketInfo: TicketInfo[] = [
  {
    amount:10,
    nftListCount:1,
    startDate: '2023/07/24 18:30',
    endDate: '2023/08/15 18:30',
    userId: "88110bc2c7624a1eb482c6797bb02c2e",
    nftId: 123456,
    sellingPrice:1,
    imageUri:"https://market-static.project-xeno.com/xeno/wk01_03_02_00_014_00_00000_00000_00000_00000_00000_00000.png",
    isNftBox: false,
  },
]
