import http from "./utils/api";
import { IAuthUser, IGeoInfo, IVerification } from "@api/userAuthApi";

export const signupApi = {

  signupByEmail(params: { email: string, verificationCode: string, geo?: IGeoInfo }): Promise<IAuthUser> {
    return http.post("/users/auth/signup/email", {
      email: params.email,
      verification_code: params.verificationCode,
      country_code: params?.geo?.countryCode || 'N/A'
    });
  },
  emailVerification(params: { email: string, language?: string }): Promise<IVerification> {
    return http.post("/users/auth/signup/email_verification", params);
  }
};
