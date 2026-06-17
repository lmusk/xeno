import http from "./utils/api";
import browser from "@api/utils/browser";

export interface WalletAddressVerification {
  verificationCode: string;
}

export interface IUser {
  walletAddress: string;
  name: string | null;
  email: string;
  loginEnabled: boolean;
  withdrawEnabled: boolean;
  status: string;
  id: string;
  gxePartner: boolean;
  officialAccount: boolean;
  creditValidFlag: boolean;
}

export interface IAuthUser {
  authToken: string;
  user: IUser;
}

export interface IVerification {
  id: number;
  email: string;
  walletAddress: string;
  verificationCode: string;
  expiredAt: string;
}

export interface IGameEntry {
  platform: string,
  email: string
}

export interface IGeoInfo {
  "ip": string;
  "network": string;
  "version": string;
  "city": string;
  "region": string;
  "regionCode": string;
  "country": string;
  "countryName": string;
  "countryCode": string;
  "countryCodeIso3": string;
  "countryCapital": string;
  "countryTld": string;
  "continentCode": string;
  "inEu": boolean;
  "postal": string;
  "latitude": number;
  "longitude": number;
  "timezone": string;
  "utcOffset": string;
  "countryCallingCcode": string;
  "currency": string;
  "currencyName": string;
  "languages": string;
  "countryArea": number;
  "countryPopulation": number;
  "asn": string;
  "org": string;
}

export const userAuthApi = {

  walletAddressVerification(params: { walletAddress: string }): Promise<WalletAddressVerification> {
    return http.post("/users/auth/wallet_address_verification",
      {
        "wallet_address": params.walletAddress
      });
  },

  loginWithWalletAddress(params: { walletAddress: string, signature: string }): Promise<IAuthUser> {
    return http.post("/users/auth/login/wallet_address", {
      wallet_address: params.walletAddress,
      signature: params.signature
    });
  },

  loginByEmail(params: { email: string, verificationCode: string, geo?: IGeoInfo }): Promise<IAuthUser> {
    return http.post("/users/auth/login/email", {
      email: params.email,
      verification_code: params.verificationCode,
      country_code: params?.geo?.countryCode || 'N/A'
    });
  },
  emailVerification(params: { email: string, language?: string }): Promise<IVerification> {
    return http.post("/users/auth/email_verification", params);
  },
  getGeoInfo(): Promise<IGeoInfo> {
    return browser.get("https://geolocation-db.com/json/")
  },
  gameEntry(params: { email: string, platform: string}): Promise<any> {
    return http.post("/users/game_entry", params)
  }
  // TODO ログアウトAPIの呼び出し実行ロジックのomit
  // logout(): Promise<IUser> {
  //   return http.get("/users/auth/logout");
  // },
};
