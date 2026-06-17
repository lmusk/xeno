import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { InitialState, ReduxState } from "@api/common";
import { NFTDetail } from "@api/nftApi";
import { IPack, ISaleRankings, userPackApi } from "@api/userPackApi";

type PackState = {
  pack: ReduxState<IPack>;
  packageContentBalance: ReduxState<number>;
  packagePurchaseRanking: ReduxState<ISaleRankings>;
};

const initialState: PackState = {
  pack: InitialState,
  packageContentBalance: InitialState,
  packagePurchaseRanking: InitialState
};

export const getPrice = createAsyncThunk<IPack, { nftSalePackageId: number }>(
  "markets/nfts/package/price",
  async (params, { rejectWithValue }) => {
    try {
      const response = await userPackApi.getPrice({
        nftSalePackageId: params.nftSalePackageId,
      });
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const getPackageContentBalance = createAsyncThunk<number, { nftSalePackageContentId: number }>(
  "/markets/nfts/package/balance",
  async (params, { rejectWithValue }) => {
    try {
      const response = await userPackApi.getPackageContentBalance({
        nftSalePackageContentId: params.nftSalePackageContentId,
      });
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const getPackagePurchaseRanking = createAsyncThunk<ISaleRankings>(
  "/markets/nfts/package/ranking",
  async (params, { rejectWithValue }) => {
    try {
      const response = await userPackApi.getPackagePurchaseRanking();
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);
export const buyPack = createAsyncThunk<
  NFTDetail[],
  {
    nftSalePackageId: number;
    beforeCall?: () => void;
    error?: (err: any) => void;
    success?: (data: any) => void;
    endCall?: () => void;
  }
>("markets/nfts/package/purchase", async (params, { rejectWithValue }) => {
  try {
    params?.beforeCall?.();
    const result = await userPackApi.buyPack({
      nftSalePackageId: params.nftSalePackageId,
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
});

const packSlice = createSlice({
  name: "pack",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPrice.pending, (state, action) => {
        state.pack.loading = true;
        state.pack.currentRequestId = action.meta.requestId;
      })
      .addCase(getPrice.fulfilled, (state, { payload, ...action }) => {
        state.pack.error = false;
        state.pack.params = action.meta.arg;
        state.pack.loading = false;
        state.pack.data = payload;
      })
      .addCase(getPrice.rejected, (state) => {
        state.pack.loading = false;
        state.pack.error = true;
      })
      // getPackageContentBalance
      .addCase(getPackageContentBalance.pending, (state, action) => {
        state.packageContentBalance.loading = true;
        state.packageContentBalance.currentRequestId = action.meta.requestId;
      })
      .addCase(getPackageContentBalance.fulfilled, (state, { payload, ...action }) => {
        state.packageContentBalance.error = false;
        state.packageContentBalance.params = action.meta.arg;
        state.packageContentBalance.loading = false;
        state.packageContentBalance.data = payload;
      })
      .addCase(getPackageContentBalance.rejected, (state) => {
        state.packageContentBalance.loading = false;
        state.packageContentBalance.error = true;
      })
      // getPackagePurchaseRanking
      .addCase(getPackagePurchaseRanking.pending, (state, action) => {
        state.packagePurchaseRanking.loading = true;
        state.packagePurchaseRanking.currentRequestId = action.meta.requestId;
      })
      .addCase(getPackagePurchaseRanking.fulfilled, (state, { payload, ...action }) => {
        state.packagePurchaseRanking.error = false;
        state.packagePurchaseRanking.params = action.meta.arg;
        state.packagePurchaseRanking.loading = false;
        state.packagePurchaseRanking.data = payload;
      })
      .addCase(getPackagePurchaseRanking.rejected, (state) => {
        state.packagePurchaseRanking.loading = false;
        state.packagePurchaseRanking.error = true;
      });
  },
});

export const selectPack = (state: RootState) => state.pack.pack;
export const selectPackageContentBalance = (state: RootState) => state.pack.packageContentBalance;
export const selectPackagePurchaseRanking = (state: RootState) => state.pack.packagePurchaseRanking;

export default packSlice.reducer;
