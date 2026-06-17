import http from "./utils/api";

export type FeeType = "FIXED_VALUE" | "PERCENTAGE"
export interface ISettings {
  tokenWithdrawFees: {
    feeType: FeeType,
    value: number,
    networkId: number,
    additionalFixedValue: number,
    tokenId: number,
    tokenCode: string
  }[]
  nftWithdrawFees: {
    value: number,
    tokenId: number,
    tokenCode: string
  }[]
  tokenPurchaseFees: {
    purchaseFee: number,
    tokenId: number
  }[]
  marketPlaceFees: {
    royalities: number,
    tradeFee: number,
  }
  disableTransaction: boolean;
  companyWallets: {
    walletAddress: string,
    division: 'GCOIN_PURCHASE' | 'POINT_PURCHASE' | 'TOKEN_WITHDRAW' | 'NFT_SELLER_PAYMENT' | 'UCOIN_PURCHASE' | 'NFT_DEPOSIT'
  }[]

  pointValues: {
    value: number,
    tokenId: number,
    tokenCode: string
  }[]
}

export interface IExchangeRate {
  symbol: string,
  rate: number,
  rateTimestamp: string
}

export const initialApi = {
  getMySettings(): Promise<ISettings> {
    return http.get("/users/system/configs");
  },
  getSettings(): Promise<ISettings> {
    return http.get("/system/configs");
  },
  getExchangeRate(symbol: string): Promise<IExchangeRate> {
    const url = '/currency_exchange_rate'
    return http.get(url, {
      params: {
        symbol: symbol
      }
    })
  }
};
