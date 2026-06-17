import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { paymentApi } from "@api/paymentApi";
import { InitialState, ReduxState } from "@api/common";
import Cookies from "js-cookie";

type PaymentState = {
  paymentTransaction: ReduxState<any>,
}

const initialState: PaymentState = {
  paymentTransaction: InitialState
};

export const getForterTokenCookie = ():string => {
  const foterToken = Cookies.get('forterToken')
  return String(foterToken)
}

export const paymentTransaction = createAsyncThunk<string, {
  point: number,
  tokenId: number,
  amount: number,
  cardId: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "payments/paymentTransaction",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const { id, accessId } = await paymentApi.registerPaymentCredit(
        { point: params.point, tokenId: params.tokenId, amount: params.amount }
      );
      const result = await paymentApi.paymentCreditWithCardId({
        id: id,
        accessId: accessId,
        point: params.point,
        amount: params.amount,
        tokenId: params.tokenId,
        forterTokenCookie: getForterTokenCookie(),
        cardId: params.cardId,
        succeededUri: process.env.NEXT_PUBLIC_MARKET_DOMAIN + "/pay-success",
        failedUri: process.env.NEXT_PUBLIC_MARKET_DOMAIN + "/pay-failed"
      });
      params?.success?.(result);
      return result;
    } catch (err: any) {
      params?.error?.(err.response?.errors || err);
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    } finally {
      params?.endCall?.();
    }
  }
);
const paymentSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

  }
});


export default paymentSlice.reducer;



