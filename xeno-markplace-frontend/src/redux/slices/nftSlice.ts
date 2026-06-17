import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { NFT, nftApi, NFTDetail, NFTType } from "@api/nftApi";
import { InitialState, ReduxState } from "@api/common";

type NftState = {
  nftTypes: ReduxState<NFTType[]>,
  nft: ReduxState<NFTDetail>
  nftTokens: ReduxState<NFTDetail[]>,
  userNft: ReduxState<any>,
  marketNft: ReduxState<any>,
}

const initialState: NftState = {
  nftTypes: InitialState,
  nft: InitialState,
  nftTokens: InitialState,
  userNft: InitialState,
  marketNft: InitialState
};

export const getNftTokens = createAsyncThunk<NFTDetail[], { nftTokenIds: string[] }>(
  "nft/byNftTokenIds",
  async (params) => {
    const response = await nftApi.getNFTByTokenIds(params);
    return response;
  }
);

export const getNftTypes = createAsyncThunk<NFTType[]>(
  "nft/types",
  async () => {
    const response = await nftApi.getNFTTypes();
    return response.data;
  }
);

export const getNft = createAsyncThunk<NFTDetail, { nftId: string }>(
  "nft/byId",
  async (params) => await nftApi.getNFT(params)
);

export const getUserNft = createAsyncThunk<any, { nftId?: string, nftTypeId?: number, referenceId?: number }>(
  "userNft/byId",
  async (params) => {
    if (params.nftId) return await nftApi.getUserNFT(params);
    return await nftApi.getUserNFTGame({ nftTypeId: params.nftTypeId, referenceId: params.referenceId });
  }
);

export const getMarketNft = createAsyncThunk<NFTDetail, { nftId: string }>(
  "marketNft/byId",
  async (params, { rejectWithValue }) => {
    try {
      return await nftApi.getMarketNFT(params);
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const buyNft = createAsyncThunk<string, {
  nftId: number,
  amount: number,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  "nft/buy",
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await nftApi.buyNFT({ nftId: params.nftId, amount: params.amount });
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

const nftSlice = createSlice({
  name: "nft",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getNftTokens.pending, (state, action) => {
        state.nftTokens.loading = true;
        state.nftTokens.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftTokens.fulfilled, (state, { payload, ...action }) => {
        state.nftTokens.error = false;
        state.nftTokens.params = action.meta.arg;
        state.nftTokens.loading = false;
        state.nftTokens.data = payload;
      })
      .addCase(getNftTokens.rejected, (state, action) => {
        state.nftTokens.loading = false;
        state.nftTokens.error = true;
      })
      .addCase(getNftTypes.pending, (state, action) => {
        state.nftTypes.loading = true;
        state.nftTypes.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftTypes.fulfilled, (state, { payload, ...action }) => {
        state.nftTypes.error = false;
        state.nftTypes.params = action.meta.arg;
        state.nftTypes.loading = false;
        state.nftTypes.data = payload;
      })
      .addCase(getNftTypes.rejected, (state, action) => {
        state.nftTypes.loading = false;
        state.nftTypes.error = true;
      })

      .addCase(getNft.pending, (state, action) => {
        state.nft.loading = true;
        state.nft.currentRequestId = action.meta.requestId;
      })
      .addCase(getNft.fulfilled, (state, { payload, ...action }) => {
        state.nft.error = false;
        state.nft.params = action.meta.arg;
        state.nft.loading = false;
        state.nft.data = payload;
      })
      .addCase(getNft.rejected, (state, action) => {
        state.nft.loading = false;
        state.nft.error = true;
      })

      .addCase(getMarketNft.pending, (state, action) => {
        state.marketNft.data = undefined;
        state.marketNft.error = undefined;
        state.marketNft.loading = true;
        state.marketNft.currentRequestId = action.meta.requestId;
      })
      .addCase(getMarketNft.fulfilled, (state, { payload, ...action }) => {
        state.marketNft.params = action.meta.arg;
        state.marketNft.loading = false;
        state.marketNft.data = payload;
      })
      .addCase(getMarketNft.rejected, (state, action) => {
        state.marketNft.loading = false;
        state.marketNft.error = action.payload;
      })

      .addCase(getUserNft.pending, (state, action) => {
        state.userNft.loading = true;
        state.userNft.currentRequestId = action.meta.requestId;
      })
      .addCase(getUserNft.fulfilled, (state, { payload, ...action }) => {
        state.userNft.error = false;
        state.userNft.params = action.meta.arg;
        state.userNft.loading = false;
        state.userNft.data = payload;
      })
      .addCase(getUserNft.rejected, (state, action) => {
        state.userNft.loading = false;
        state.userNft.error = true;
      });
  }
});

export const selectNftTypes = (state: RootState) => state.nft.nftTypes;
export const selectNFT = (state: RootState) => state.nft.nft;
export const selectNFTTokens = (state: RootState) => state.nft.nftTokens;
export const selectUserNFT = (state: RootState) => state.nft.userNft;
export const selectMarketNFT = (state: RootState) => state.nft.marketNft;

export default nftSlice.reducer;



