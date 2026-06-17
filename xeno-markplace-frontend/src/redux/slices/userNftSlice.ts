import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import {
  userNftApi,
  UserNFTTransactionItem,
  UserNftTransactionId,
  NftQuantity, NftSaleHistoryItem
} from "@api/userNftApi";
import { Paginate } from "@api/utils/common";
import { INFTType } from "@constants/NFTType";
import { InitialState, ReduxState } from "@api/common";
import { ICostOpenNFTBox, userNFTBoxApi } from "@api/userNFTBoxApi";

type NftState = {
  nfts: ReduxState<Paginate<INftItem>>,
  nftTransactions: ReduxState<Paginate<UserNFTTransactionItem>>,
  nftTransactionId: ReduxState<UserNftTransactionId>,
  nftQuantities: ReduxState<NftQuantity>,
  nftSaleHistories: ReduxState<NftSaleHistoryItem[]>,

  costNFTOpenBox: ReduxState<ICostOpenNFTBox[]>
}

const initialState: NftState = {
  nfts: InitialState,
  nftTransactions: InitialState,
  nftTransactionId: InitialState,
  nftQuantities: InitialState,
  nftSaleHistories: InitialState,
  costNFTOpenBox: InitialState
};

export const postWithdrawNFT = createAsyncThunk<string, {
  nftId: number,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  'users/nfts/withdraw',
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await userNftApi.postWithdrawNFT(params);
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
)
export const getUserNFTs = createAsyncThunk(
  "userNft/ntfs",
  async (params: { nftType: INFTType, page: number, pageSize: number }, { rejectWithValue }) => {
    try {
      return await userNftApi.getUserNFTs(params);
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

export const getUserNftTransactions = createAsyncThunk(
  "userNft/transactions",
  async (params: { division?: string, from?: string, to?: string, page?: number, page_size?: number }, { rejectWithValue }) => {
    try {
      return await userNftApi.getUserNftTransactions(params);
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

export const getUserNftTransactionId = createAsyncThunk(
  "userNft/transactionsId",
  async (params: { id: string }, { rejectWithValue }) => {
    try {
      return await userNftApi.getUserNftTransactionId(params);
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

export const getUserNftQuantities = createAsyncThunk(
  "userNft/quantities",
  async (_, { rejectWithValue }) => {
    try {
      return await userNftApi.getUserNftQuantities();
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

export const getUserNftSalePurchaseHistories = createAsyncThunk<NftSaleHistoryItem[], { page: number, pageSize: number }>(
  "userNft/salePurchaseHistories",
  async (params, { rejectWithValue }) => {
    try {
      const result = await userNftApi.getNftSaleHistories(params);
      return result.data;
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

export const getCostOpenNFTBox = createAsyncThunk<ICostOpenNFTBox[], { nftId: number, gameUserId?: number, userTreasureChestId?: number }>(
  "users/nfts/getCostOpenNFTBox",
  async (params, { rejectWithValue }) => {
    try {
      const result = await userNFTBoxApi.getCostOpenNFTBox({
        nftId: params.nftId,
        gameUserId: params.gameUserId,
        userTreasureChestId: params.userTreasureChestId
      });
      return result;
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

export const openNFTBox = createAsyncThunk<INftItem, {
  nftId: number,
  gameUserId?: number,
  userTreasureChestId?: number
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  'users/nfts/openNFTBox',
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await userNFTBoxApi.openNFTBox({
        nftId: params.nftId,
        gameUserId: params.gameUserId,
        userTreasureChestId: params.userTreasureChestId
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
)

const userNftSlice = createSlice({
  name: "userNft",
  initialState,
  reducers: {
    clearCostOpenNFTBox: (state, action: PayloadAction<void>) => {
      state.costNFTOpenBox = InitialState
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserNFTs.pending, (state, action) => {
        state.nfts.data = undefined;
        state.nfts.loading = true;
        state.nfts.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserNFTs.fulfilled, (state, { payload, ...action }) => {
        state.nfts.error = false;
        state.nfts.params = action.meta.arg;
        state.nfts.loading = false;
        state.nfts.data = payload;
      })
      .addCase(getUserNFTs.rejected, (state, action) => {
        state.nfts.loading = false;
        state.nfts.error = action.payload;
      })
      .addCase(getUserNftTransactions.pending, (state, action) => {
        if (action.meta.arg.page === 1 && state.nftTransactions.data) {
          state.nftTransactions.data.data = [];
        }
        state.nftTransactions.loading = true;
        state.nftTransactions.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserNftTransactions.fulfilled, (state, { payload, ...action }) => {
        state.nftTransactions.error = false;
        state.nftTransactions.params = action.meta.arg;
        state.nftTransactions.loading = false;
        const oldData = state.nftTransactions.data?.data
        state.nftTransactions.data = payload;
        state.nftTransactions.data.data = [...(oldData || []), ...payload.data]
      })
      .addCase(getUserNftTransactions.rejected, (state, { payload }) => {
        state.nftTransactions.loading = false;
        state.nftTransactions.error = true;
      })
      .addCase(getUserNftTransactionId.pending, (state, action) => {
        state.nftTransactionId.loading = true;
        state.nftTransactionId.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserNftTransactionId.fulfilled, (state, { payload, ...action }) => {
        state.nftTransactionId.error = false;
        state.nftTransactionId.params = action.meta.arg;
        state.nftTransactionId.loading = false;
        state.nftTransactionId.data = payload;
      })
      .addCase(getUserNftTransactionId.rejected, (state, action) => {
        state.nftTransactionId.loading = false;
        state.nftTransactionId.error = true;
      })
      .addCase(getUserNftQuantities.pending, (state, action) => {
        state.nftQuantities.loading = true;
        state.nftQuantities.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserNftQuantities.fulfilled, (state, { payload, ...action }) => {
        state.nftTransactionId.error = false;
        state.nftTransactionId.params = action.meta.arg;
        state.nftQuantities.loading = false;
        state.nftQuantities.data = payload;
      })
      .addCase(getUserNftQuantities.rejected, (state, action) => {
        state.nftQuantities.loading = false;
        state.nftQuantities.error = true;
      })
      .addCase(getUserNftSalePurchaseHistories.pending, (state, action) => {
        if (action.meta.arg.page === 1) {
          state.nftSaleHistories.data = [];
        }
        state.nftSaleHistories.loading = true;
        state.nftSaleHistories.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserNftSalePurchaseHistories.fulfilled, (state, { payload, ...action }) => {
        state.nftSaleHistories.error = false;
        state.nftSaleHistories.params = action.meta.arg;
        state.nftSaleHistories.loading = false;
        if (action.meta.arg.page === 1) {
          state.nftSaleHistories.data = [];
        }
        state.nftSaleHistories.data = [...(state.nftSaleHistories.data || []), ...payload];
      })
      .addCase(getUserNftSalePurchaseHistories.rejected, (state, action) => {
        state.nftSaleHistories.loading = false;
        state.nftSaleHistories.error = true;
      })

      .addCase(getCostOpenNFTBox.pending, (state, action) => {
        state.costNFTOpenBox.data = undefined;
        state.costNFTOpenBox.loading = true;
        state.costNFTOpenBox.currentRequestId = action.meta.requestId;
      })
      .addCase(getCostOpenNFTBox.fulfilled, (state, { payload, ...action }) => {
        state.costNFTOpenBox.error = undefined;
        state.costNFTOpenBox.params = action.meta.arg;
        state.costNFTOpenBox.loading = false;
        state.costNFTOpenBox.data = payload;
      })
      .addCase(getCostOpenNFTBox.rejected, (state, action) => {
        state.costNFTOpenBox.loading = false;
        state.costNFTOpenBox.error = true;
      })
  }
});
export const { clearCostOpenNFTBox } = userNftSlice.actions;

export const selectUserNfts = (state: RootState) => state.userNft.nfts;
export const selectUserNftTransactions = (state: RootState) => state.userNft.nftTransactions;
export const selectCostNFTOpenBox = (state: RootState) => state.userNft.costNFTOpenBox;
export const selectUserNftQuantities = (state: RootState) => state.userNft.nftQuantities;
export const selectUserNftSaleHistories = (state: RootState) => state.userNft.nftSaleHistories;

export default userNftSlice.reducer;
