import http from "./utils/api";

export interface IPaymentAccess {
  "id": string;
  "accessId": string;
  "point": number;
  "tokenId": number;
  "amount": number;
}


export const paymentApi = {
  paymentCard(params: {cardToken: string}) {
    return http.post(`/payments/cards`, {
      card_token: params.cardToken,
      default: true
    })
  },
  registerPaymentCredit(params: {point: number, tokenId: number, amount: number}): Promise<IPaymentAccess> {
    return http.post(`/payments/payment`, {
      token_id: params.tokenId,
      amount: params.amount,
      point: params.point
    })
  },
  paymentCreditWithCardToken(params: {
    id:  string,
    accessId: string,
    point: number,
    amount: number,
    tokenId: number,
    forterTokenCookie: string,
    cardToken: string,
    succeededUri: string,
    failedUri: string}): Promise<any> {

    return http.put(`/payments/payment`, {
      id: params.id,
      access_id: params.accessId,
      point: params.point,
      amount: params.amount,
      token_id: params.tokenId,
      forter_token_cookie: params.forterTokenCookie,
      card_token: params.cardToken,
      succeeded_uri: params.succeededUri,
      failed_uri: params.failedUri
    })
  },
  paymentCreditWithCardId(params: {id:  string,
    accessId: string,
    point: number,
    amount: number,
    tokenId: number,
    forterTokenCookie: string,
    cardId: string,
    succeededUri: string,
    failedUri: string}): Promise<any> {

    return http.put(`/payments/payment`, {
      id: params.id,
      access_id: params.accessId,
      point: params.point,
      amount: params.amount,
      token_id: params.tokenId,
      forter_token_cookie: params.forterTokenCookie,
      card_id: params.cardId,
      succeeded_uri: params.succeededUri,
      failed_uri: params.failedUri
    })
  },
  deletePaymentCard(params: {cardId: string}) {
    return http.delete(`/payments/cards/${params.cardId}`)
  }
};
