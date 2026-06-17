import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { InitialState, ReduxState } from "@api/common";
import { IExchangeRate, initialApi, ISettings } from "@api/initialApi";
import { INFTType } from "@constants/NFTType";

type InitialState = {
  settings: ReduxState<ISettings>,
  mySettings: ReduxState<ISettings>,
  exchangeRateGXEUSD: ReduxState<IExchangeRate>,
  exchangeRateUSDJPY: ReduxState<IExchangeRate>,
  exchangeRateUXEUSD: ReduxState<IExchangeRate>,
  marketActiveNFT?: INFTType
}

const initialState: InitialState = {
  settings: InitialState,
  mySettings: InitialState,
  exchangeRateGXEUSD: InitialState,
  exchangeRateUSDJPY: InitialState,
  exchangeRateUXEUSD: InitialState
};

export const getMySettings = createAsyncThunk<ISettings>(
  "initial/getMySettings",
  async (params, { rejectWithValue }) => {
    try {
      return await initialApi.getMySettings();
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  });

// export const getSettings = createAsyncThunk<ISettings>(
//   "initial/getSettings",
//   async (params, { rejectWithValue }) => {
//     try {
//       return await initialApi.getSettings();
//     } catch (err: any) {
//       if (!err.response) {
//         throw err;
//       }
//       return rejectWithValue(err.response.data);
//     }
//   });

export const getExchangeRateGXEUSD = createAsyncThunk<IExchangeRate>(
  "initial/getExchangeRateGXEUSD",
  async (params) => await initialApi.getExchangeRate("GXEUSD")
);

export const getExchangeRateUSDJPY = createAsyncThunk<IExchangeRate>(
  "initial/getExchangeRateUSDJPY",
  async (params) => await initialApi.getExchangeRate("USDJPY")
);

export const getExchangeRateUXEUSD = createAsyncThunk<IExchangeRate>(
  "initial/getExchangeRateUXEUSD",
  async (params) => await initialApi.getExchangeRate("UXEUSD")
);

const initialSlice = createSlice({
  name: "initial",
  initialState,
  reducers: {
    setMarketActiveNFT: (state, action: PayloadAction<INFTType>) => {
      state.marketActiveNFT = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMySettings.pending, (state, action) => {
        state.mySettings.data = undefined;
        state.mySettings.loading = true;
        state.mySettings.currentRequestId = action.meta.requestId;
      })
      .addCase(getMySettings.fulfilled, (state, { payload, ...action }) => {
        state.mySettings.error = false;
        state.mySettings.loading = false;
        state.mySettings.data = payload;
      })
      .addCase(getMySettings.rejected, (state, action) => {
        state.mySettings.loading = false;
        state.mySettings.error = action.payload;
      })
      // .addCase(getSettings.pending, (state, action) => {
      //   state.settings.data = undefined;
      //   state.settings.loading = true;
      //   state.settings.currentRequestId = action.meta.requestId;
      // })
      // .addCase(getSettings.fulfilled, (state, { payload, ...action }) => {
      //   state.settings.error = false;
      //   state.settings.loading = false;
      //   state.settings.data = payload;
      // })
      // .addCase(getSettings.rejected, (state, action) => {
      //   state.settings.loading = false;
      //   state.settings.error = action.payload;
      // })
      .addCase(getExchangeRateGXEUSD.pending, (state, action) => {
        state.exchangeRateGXEUSD.data = undefined;
        state.exchangeRateGXEUSD.loading = true;
        state.exchangeRateGXEUSD.currentRequestId = action.meta.requestId;
      })
      .addCase(getExchangeRateGXEUSD.fulfilled, (state, { payload, ...action }) => {
        state.exchangeRateGXEUSD.error = false;
        state.exchangeRateGXEUSD.loading = false;
        state.exchangeRateGXEUSD.data = payload;
      })
      .addCase(getExchangeRateGXEUSD.rejected, (state, action) => {
        state.exchangeRateGXEUSD.loading = false;
        state.exchangeRateGXEUSD.error = action.payload;
      })
      .addCase(getExchangeRateUXEUSD.pending, (state, action) => {
        state.exchangeRateUXEUSD.data = undefined;
        state.exchangeRateUXEUSD.loading = true;
        state.exchangeRateUXEUSD.currentRequestId = action.meta.requestId;
      })
      .addCase(getExchangeRateUXEUSD.fulfilled, (state, { payload, ...action }) => {
        state.exchangeRateUXEUSD.error = false;
        state.exchangeRateUXEUSD.loading = false;
        state.exchangeRateUXEUSD.data = payload;
      })
      .addCase(getExchangeRateUXEUSD.rejected, (state, action) => {
        state.exchangeRateUXEUSD.loading = false;
        state.exchangeRateUXEUSD.error = action.payload;
      })
      .addCase(getExchangeRateUSDJPY.pending, (state, action) => {
        state.exchangeRateUSDJPY.data = undefined;
        state.exchangeRateUSDJPY.loading = true;
        state.exchangeRateUSDJPY.currentRequestId = action.meta.requestId;
      })
      .addCase(getExchangeRateUSDJPY.fulfilled, (state, { payload, ...action }) => {
        state.exchangeRateUSDJPY.error = false;
        state.exchangeRateUSDJPY.loading = false;
        state.exchangeRateUSDJPY.data = payload;
      })
      .addCase(getExchangeRateUSDJPY.rejected, (state, action) => {
        state.exchangeRateUSDJPY.loading = false;
        state.exchangeRateUSDJPY.error = action.payload;
      });
  }
});

export const { setMarketActiveNFT } = initialSlice.actions;

export const selectMySettings = (state: RootState) => state.initial.mySettings;

export const selectSettings = (state: RootState) => state.initial.settings;
export const selectMarketActiveNFT = (state: RootState) => state.initial.marketActiveNFT;

export const selectExchangeRateGXEUSD = (state: RootState) => state.initial.exchangeRateGXEUSD;

export const selectExchangeRateUSDJPY = (state: RootState) => state.initial.exchangeRateUSDJPY;

export const selectExchangeRateUXEUSD = (state: RootState) => state.initial.exchangeRateUXEUSD;


export default initialSlice.reducer;
