import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import {marketApi} from "@api/marketApi";

type MarketState = {
}

const initialState: MarketState = {
}

export const postSellNFT = createAsyncThunk<string, {
  nftId: number,
  sellingPrice: number,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  'market/nfts/sell/post',
async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await marketApi.postSellNFT(params);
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

export const putSellNFT = createAsyncThunk<string, {
  nftId: number,
  sellingPrice: number,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  'market/nfts/sell/put',
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await marketApi.putSellNFT(params);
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

export const deleteSellNFT = createAsyncThunk<string, {
  nftId: number,
  beforeCall?: () => void,
  error?: (err: any) => void,
  success?: (data: any) => void,
  endCall?: () => void
}>(
  'market/nfts/sell/delete',
  async (params, { rejectWithValue }) => {
    try {
      params?.beforeCall?.();
      const result = await marketApi.deleteSellNFT(params);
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

const marketSlice = createSlice({
  name: 'market',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
  }
})

export default marketSlice.reducer
