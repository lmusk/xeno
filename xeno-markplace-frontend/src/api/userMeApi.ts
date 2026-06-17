import http from "./utils/api";
import { IVerification } from "@api/userAuthApi";

export interface IUser {
  walletAddress: string;
  name: string;
  email: string;
  loginEnabled: boolean;
  withdrawEnabled: boolean;
  userStatus: string;
  id: string;
  gxePartner: boolean;
  officialUser: boolean;
  creditValidFlag: boolean;
  exhibitControlFlag: boolean;

  gameUserId?: number
}

export interface ICard {
  cardId: string;
  cardNo: string;
  expire: string;
  holderName: string;
  type: string;
}

export interface IUpdateUser {
  walletAddress: string
  name: string
  email: string
}
export const userMeApi = {

  currentUser(): Promise<IUser> {
    return http.get("/users/me");
  },
  getCard(): Promise<ICard[]> {
    return http.get("/payments/cards");
  },
  emailVerification(params: { email: string }): Promise<IVerification> {
    return http.post("/users/me/email_verification", params);
  },
  updateEmail(params: { email: string, verificationCode: string }): Promise<IUpdateUser> {
    return http.put("/users/me/email", {
      email: params.email,
      verification_code: params.verificationCode
    });
  },
  walletAddressVerification(params: { walletAddress: string}): Promise<IVerification> {
    return http.post("/users/me/wallet_address_verification", {
      wallet_address: params.walletAddress
    });
  },
  updateWalletAddress(params: { walletAddress: string, signature: string }): Promise<IUpdateUser> {
    return http.put("/users/me/wallet_address", {
      wallet_address: params.walletAddress,
      signature: params.signature
    });
  }

};
