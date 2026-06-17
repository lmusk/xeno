import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {RootState} from "@redux/store";
import {ICard, IUpdateUser, IUser, userMeApi} from "@api/userMeApi";
import {IVerification} from "@api/userAuthApi";
import {InitialState, ReduxState} from "@api/common";
import {Web3Item} from "@redux/slices/walletSlice";

type UserState = {
  currentUser: ReduxState<IUser>
  paymentCard: ReduxState<ICard[]>
}

const initialState: UserState = {
  currentUser: InitialState,
  paymentCard:{
    currentRequestId: "",
    loading: false,
    error: false,
    data: [{
      cardId: '',
      cardNo: '',
      expire: '',
      holderName: '',
      type: ''
    }]
  }


};

export const getUserInfo = createAsyncThunk<IUser>(
  "user/info",
  async (params, {rejectWithValue}) => {
    try {
      return await userMeApi.currentUser();
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  });

export const getCardList = createAsyncThunk<ICard[]>(
  "user/card",
  async (params, {rejectWithValue}) => {
    try {
      return await userMeApi.getCard();
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  });

export const userEmailVerification = createAsyncThunk<IVerification, {
  email: string,
  language: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/me/email_verification",
  async (params, {rejectWithValue}) => {
    try {
      params?.beforeCall?.();
      const result = await userMeApi.emailVerification(params);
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

export const updateEmail = createAsyncThunk<IUpdateUser, {
  email: string,
  verificationCode: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/update/email",
  async (params, {rejectWithValue}) => {
    try {
      params?.beforeCall?.();
      const result = await userMeApi.updateEmail(params);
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

export const updateWalletAddress = createAsyncThunk<IUpdateUser, {
  walletAddress?: string,
  web3Item?: Web3Item,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void,
}>(
  "users/me/update/wallet_address",
  async (params, {rejectWithValue}) => {
    try {
      params?.beforeCall?.();
      const [address = ""] = await params?.web3Item?.web3.eth.getAccounts() || [];

      const verifyCode = await userMeApi.walletAddressVerification({walletAddress: address});
      const signature = await params?.web3Item?.web3.eth.personal.sign(
        verifyCode.verificationCode,
        address,
        "",
        (err, signature) => {
          if (err) console.error("err", err, signature);
        }
      );

      const result = await userMeApi.updateWalletAddress({
        walletAddress: address,
        signature: signature || ""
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
const userMeSlice = createSlice({
  name: "userMe",
  initialState,
  reducers: {
    clearUserInfo: (state, action: PayloadAction<void>) => {
      state.currentUser = InitialState;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserInfo.pending, (state, action) => {
        state.currentUser.loading = true;
        state.currentUser.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserInfo.fulfilled, (state, {payload, ...action}) => {
        state.currentUser.error = false;
        state.currentUser.loading = false;
        state.currentUser.data = payload;
      })
      .addCase(getUserInfo.rejected, (state, action) => {
        state.currentUser.loading = false;
        state.currentUser.error = action.payload;
      })
      .addCase(getCardList.pending, (state, action) => {
        state.paymentCard.loading = true;
        state.paymentCard.currentRequestId = action.meta.requestId;
      })
      .addCase(getCardList.fulfilled, (state, {payload, ...action}) => {
        state.paymentCard.error = false;
        state.paymentCard.loading = false;
        state.paymentCard.data = payload.length > 0 ? payload : [{
          cardId: '',
          cardNo: '',
          expire: '',
          holderName: '',
          type: ''
        }];
      })
      .addCase(getCardList.rejected, (state, action) => {
        state.paymentCard.loading = false;
        state.paymentCard.error = action.payload;
      })
  }
});

export const {clearUserInfo} = userMeSlice.actions;
export const selectCurrentUser = (state: RootState) => state.userMe.currentUser;
export const selectPaymentCard = (state: RootState) => state.userMe.paymentCard;
export default userMeSlice.reducer;
