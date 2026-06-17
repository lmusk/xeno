import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { IGameEntry, IGeoInfo, IUser, IVerification, userAuthApi } from "@api/userAuthApi";
import { InitialState, ReduxState } from "@api/common";
import { Web3Item } from "@redux/slices/walletSlice";
import { signupApi } from "@api/signupApi";
import { camelizeKeys } from "humps";

export interface AuthState {
  authUser: ReduxState<string>,
  geoInfo: ReduxState<IGeoInfo>,
  authUserLoading: boolean,
  language?: string
}

const initialState: AuthState = {
  authUser: InitialState,
  geoInfo: InitialState,
  authUserLoading: false
};

export const gameEntry = createAsyncThunk<IGameEntry, {
  email: string,
  platform: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/game_entry",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await userAuthApi.gameEntry(params);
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

export const getGeoInfo = createAsyncThunk<IGeoInfo, {
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "getGeoInfo",
  async (params, { rejectWithValue }) => {
    try {
      return await userAuthApi.getGeoInfo();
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

export const loginByEmail = createAsyncThunk<string, {
  email: string,
  verificationCode: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/auth/login/email",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      let geo;
      try {
        geo = await userAuthApi.getGeoInfo();
      } catch (error: any) {
      }
      const result = await userAuthApi.loginByEmail({ ...params, geo: geo });
      params?.success?.(result);
      return result.authToken;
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
export const emailVerification = createAsyncThunk<IVerification, {
  email: string,
  language: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/auth/email_verification",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await userAuthApi.emailVerification(params);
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

export const loginByWalletAddress = createAsyncThunk<string, {
  walletAddress: string,
  web3Item: Web3Item,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void,
}>(
  "users/auth/loginByWalletAddress",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();

      const getAddress = (await params.web3Item.web3.eth.getAccounts());

      const verifyCode = await userAuthApi.walletAddressVerification({ walletAddress: getAddress[0] });
      const signature = await params.web3Item.web3.eth.personal.sign(
        verifyCode.verificationCode,
        getAddress[0],
        "",
        (err, signature) => {
          if (err) console.error("err", err, signature);
        }
      );
      const result = await userAuthApi.loginWithWalletAddress({
        walletAddress: getAddress[0],
        signature: signature
      });
      params?.success?.(result);
      return result.authToken;
    } catch (err: any) {
      err = { ...err, code: err.code ?? "4001" };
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

export const signupEmailVerification = createAsyncThunk<IVerification, {
  email: string,
  language: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/auth/signup/email_verification",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await signupApi.emailVerification(params);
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

export const signupByEmail = createAsyncThunk<string, {
  email: string,
  verificationCode: string,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "users/auth/signup/email",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      let geo;
      try {
        geo = await userAuthApi.getGeoInfo();
      } catch (error: any) {
      }
      const result = await signupApi.signupByEmail({ ...params, geo: geo });
      params?.success?.(result);
      return result.authToken;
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

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logOut: (state) => {
      state.authUser = InitialState;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(loginByEmail.pending, (state, action) => {
        state.authUser.error = undefined;
        state.authUser.data = undefined;
        state.authUserLoading = true;
        state.authUser.currentRequestId = action.meta.requestId;
      })
      .addCase(loginByEmail.fulfilled, (state, { payload, ...action }) => {
        state.authUser.error = undefined;
        state.authUserLoading = false;
        state.authUser.data = payload;
      })
      .addCase(loginByEmail.rejected, (state, action) => {
        state.authUserLoading = false;
        state.authUser.error = action.payload;
      })

      .addCase(loginByWalletAddress.pending, (state, action) => {
        state.authUser.error = undefined;
        state.authUser.data = undefined;
        state.authUserLoading = true;
        state.authUser.currentRequestId = action.meta.requestId;
      })
      .addCase(loginByWalletAddress.fulfilled, (state, { payload, ...action }) => {
        state.authUser.error = undefined;
        state.authUserLoading = false;
        state.authUser.data = payload;
      })
      .addCase(loginByWalletAddress.rejected, (state, action) => {
        state.authUserLoading = false;
        state.authUser.error = action.payload;
      })

      .addCase(signupByEmail.pending, (state, action) => {
        state.authUser.error = undefined;
        state.authUser.data = undefined;
        state.authUserLoading = true;
        state.authUser.currentRequestId = action.meta.requestId;
      })
      .addCase(signupByEmail.fulfilled, (state, { payload, ...action }) => {
        state.authUser.error = undefined;
        state.authUserLoading = false;
        state.authUser.data = payload;
      })
      .addCase(signupByEmail.rejected, (state, action) => {
        state.authUserLoading = false;
        state.authUser.error = action.payload;
      })

      .addCase(getGeoInfo.pending, (state, action) => {
        state.geoInfo.error = undefined;
        state.geoInfo.data = undefined;
        state.authUserLoading = true;
        state.geoInfo.currentRequestId = action.meta.requestId;
      })
      .addCase(getGeoInfo.fulfilled, (state, { payload, ...action }) => {
        state.geoInfo.error = undefined;
        state.authUserLoading = false;
        state.geoInfo.data = payload;
      })
      .addCase(getGeoInfo.rejected, (state, action) => {
        state.authUserLoading = false;
        state.geoInfo.error = action.payload;
      });
  }
});
export const { logOut, setLanguage } = authSlice.actions;

export const selectAuthUser = (state: RootState) => ({ ...state.auth.authUser, loading: state.auth.authUserLoading });
export const selectAuthToken = (state: RootState) => state.auth.authUser.data;
export const selectGeoInfo = (state: RootState) => camelizeKeys(state.auth.geoInfo.data);

export const selectLanguage = (state: RootState) => state.auth.language;

export default authSlice.reducer;
