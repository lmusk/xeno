import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IToken, ITokenTransaction, ITokenTransactionPageRequest, userTokenApi } from "@api/userTokenApi";
import { RootState } from "@redux/store";
import { Paginate } from "@api/utils/common";
import { InitialState, ReduxState } from "@api/common";

type TokenState = {
  tokens: ReduxState<IToken[]>,
  transactions: ReduxState<Paginate<ITokenTransaction>>,
  withdraw?: boolean,
  withdrawToken: ReduxState<any>
}

const initialState: TokenState = {
  tokens: InitialState,
  transactions: InitialState,
  withdrawToken: InitialState
};

export const getTokens = createAsyncThunk<IToken[]>(
  "token/list",
  async (_, { rejectWithValue }) => {
    try {
      return (await userTokenApi.getTokens())
        .map(({ tokenCode, ...other }) => {
          return { tokenCode: tokenCode.replace("p", ""), ...other } as IToken;
        });
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      // Use `err.response.data` as `action.payload` for a `rejected` action,
      // by explicitly returning it using the `rejectWithValue()` utility
      return rejectWithValue(err.response.data);
    }
  }
);

export const getTokenTransactions = createAsyncThunk(
  "token/transactions",
  async (params: ITokenTransactionPageRequest, { rejectWithValue }) => {
    try {
      return await userTokenApi.getTokenTransactionPage(params);
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      // Use `err.response.data` as `action.payload` for a `rejected` action,
      // by explicitly returning it using the `rejectWithValue()` utility
      return rejectWithValue(err.response.data);
    }
  }
);

export const useToken = createAsyncThunk(
  "tokens/use",
  async (params: { gameUserId?: number, commonUserId: string, tokenId: string, amount: number, platformId: number }, { rejectWithValue }) => {
    try {
      return await userTokenApi.useToken(params);
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      // Use `err.response.data` as `action.payload` for a `rejected` action,
      // by explicitly returning it using the `rejectWithValue()` utility
      return rejectWithValue(err.response.data);
    }
  }
);

export const withdrawToken = createAsyncThunk(
  "tokens/withdraw",
  async (params: { networkId: number, tokenId: number, pointAmount: number, tokenAmount: number }, { rejectWithValue }) => {
    try {
      return await userTokenApi.withdrawToken(params);
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      // Use `err.response.data` as `action.payload` for a `rejected` action,
      // by explicitly returning it using the `rejectWithValue()` utility
      return rejectWithValue(err.response.data);
    }
  }
);

export const deleteWithdrawToken = createAsyncThunk(
  "token/withdraw/delete",
  async (params: { id: number }, { getState }) => {
    return await userTokenApi.deleteWithdrawToken(params);
  }
);

const tokenSlice = createSlice({
  name: "token",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTokens.pending, (state, action) => {
        state.tokens.loading = true;
        state.tokens.currentRequestId = action.meta.requestId;
      })
      .addCase(getTokens.fulfilled, (state, { payload, ...action }) => {
        state.tokens.error = false;
        state.tokens.params = action.meta.arg;
        state.tokens.loading = false;
        state.tokens.data = payload;
      })
      .addCase(getTokens.rejected, (state, { payload }) => {
        state.tokens.loading = false;
        state.tokens.error = true;
      })
      .addCase(getTokenTransactions.pending, (state, action) => {
        if (action.meta.arg.page === 1 && state.transactions.data) {
          state.transactions.data.data = [];
        }
        state.transactions.loading = true;
        state.transactions.currentRequestId = action.meta.requestId;
      })
      .addCase(getTokenTransactions.fulfilled, (state, { payload, ...action }) => {
        state.transactions.error = false;
        state.transactions.params = action.meta.arg;
        state.transactions.loading = false;
        const oldData = state.transactions.data?.data
        state.transactions.data = payload;
        state.transactions.data.data = [...(oldData || []), ...payload.data]
      })
      .addCase(getTokenTransactions.rejected, (state, { payload }) => {
        state.transactions.loading = false;
        state.transactions.error = true;
      })
      .addCase(withdrawToken.pending, (state, action) => {
        state.withdrawToken.loading = true;
        state.withdrawToken.currentRequestId = action.meta.requestId;
      })
      .addCase(withdrawToken.fulfilled, (state, { payload, ...action }) => {
        state.withdrawToken.error = false;
        state.withdrawToken.params = action.meta.arg;
        state.withdrawToken.loading = false;
        state.withdrawToken.data = payload;
      })
      .addCase(withdrawToken.rejected, (state, { payload }) => {
        state.withdrawToken.loading = false;
        state.withdrawToken.error = payload;
      });
  }
});

export const selectTokens = (state: RootState) => state.token.tokens;
export const selectTokenTransactions = (state: RootState) => state.token.transactions;
export const selectWithdrawToken = (state: RootState) => state.token.withdrawToken;

export default tokenSlice.reducer;
