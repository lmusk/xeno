import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {RootState} from '@redux/store'
import {IMarketTransaction, ITransactionPageRequest, userMarketApi} from "@api/userMarketApi";
import { InitialState, ReduxState } from "@api/common";
import { Paginate } from "@api/utils/common";

type UserMarketState = {
  transactions: ReduxState<Paginate<IMarketTransaction>>,
  transaction: ReduxState<IMarketTransaction>
}

const initialState: UserMarketState = {
  transactions: InitialState,
  transaction: InitialState
}

export const getMarketTransactionDetail = createAsyncThunk<IMarketTransaction, {id: string}>(
  'transactions/detail',
  async (params: {id: string}) => {
    return await userMarketApi.getTransactionDetail(params)
  }
)

export const getMarketTransactions = createAsyncThunk<Paginate<IMarketTransaction>, ITransactionPageRequest>(
  'transactions/list',
  async (payload: ITransactionPageRequest, {rejectWithValue}) => {
    try {
      return await userMarketApi.getTransactions(payload);
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      // Use `err.response.data` as `action.payload` for a `rejected` action,
      // by explicitly returning it using the `rejectWithValue()` utility
      return rejectWithValue(err.response.data);
    }
  }
)

const userMarketSlice = createSlice({
  name: 'userMarket',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMarketTransactionDetail.pending, (state, action) => {
        state.transaction.loading = true;
        state.transaction.currentRequestId = action.meta.requestId;
      })
      .addCase(getMarketTransactionDetail.fulfilled, (state, { payload, ...action }) => {
        state.transaction.error = false;
        state.transaction.params = action.meta.arg;
        state.transaction.loading = false;
        state.transaction.data = payload
      })
      .addCase(getMarketTransactionDetail.rejected, (state, { payload }) => {
        state.transaction.loading = false;
        state.transaction.error = true;
      })

      .addCase(getMarketTransactions.pending, (state, action) => {
        if (action.meta.arg.page === 1 && state.transactions.data) {
          state.transactions.data.data = [];
        }
        state.transactions.loading = true;
        state.transactions.currentRequestId = action.meta.requestId;
      })
      .addCase(getMarketTransactions.fulfilled, (state, { payload, ...action }) => {
        state.transactions.error = false;
        state.transactions.params = action.meta.arg;
        state.transactions.loading = false;
        const oldData = state.transactions.data?.data
        state.transactions.data = payload;
        state.transactions.data.data = [...(oldData || []), ...payload.data]
      })
      .addCase(getMarketTransactions.rejected, (state, { payload }) => {
        state.transactions.loading = false;
        state.transactions.error = true;
      })
  }
})

export const selectUserMarketTransactionDetail = (state: RootState) => state.userMarket.transaction
export const selectUserMarketTransactions = (state: RootState) => state.userMarket.transactions

export default userMarketSlice.reducer
