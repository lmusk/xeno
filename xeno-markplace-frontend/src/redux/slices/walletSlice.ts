import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import Web3 from "web3";
import { InfoNetwork, loadWalletProviders, tryConnectWallet } from "@web3/index";
import WalletConnectProvider from "@walletconnect/web3-provider";
import { InitialState, ReduxState } from "@api/common";

export interface WalletState {
  init: ReduxState<{
    web3Metamask?: Web3Item,
    web3WalletConnect?: Web3Item
  }>;
  current: ReduxState<Wallet>;
  openWalletConnect: boolean;
}

export interface Web3Item {
  web3: Web3,
  provider: any,
  chainID: string,
  networkItem: InfoNetwork,
  listNetwork: InfoNetwork[],
}

export type WalletType = "metamask" | "walletConnect"

export interface Wallet {
  address?: string,
  connected: boolean,
  walletType: WalletType,
}

const initialState: WalletState = {
  current: InitialState,
  init: InitialState,
  openWalletConnect: false
};

export const initWallet = createAsyncThunk<{ web3Metamask?: Web3Item, web3WalletConnect?: Web3Item }>(
  "wallet/init",
  async () => {
    return await loadWalletProviders();
  }
);

export const walletConnectAction = createAsyncThunk<Wallet, { web3Item: Web3Item, type: WalletType, callback?: (err: any) => void }>(
  "wallet/connect",
  async (params, { rejectWithValue }) => {
    try {
      return await tryConnectWallet(params.web3Item, params.type);
    } catch (err: any) {
      params?.callback?.(err)
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const getAccountsWallet = createAsyncThunk<Wallet, any>(
  "wallet/getAccountsWallet",
  async (params, { rejectWithValue }) => {
    try {
      const accounts = await params.web3Item.web3.eth.getAccounts();
      if ((accounts || []).length > 0) {
        return {
          connected: true,
          walletType: params.type,
          address: accounts[0]
        };
      } else {
        return {
          connected: false,
          walletType: params.type
        };
      }

    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);

const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    disconnect: (state) => {
      state.current.data?.walletType === "walletConnect"
      && (state.init.data?.web3WalletConnect?.provider as WalletConnectProvider).disconnect();
      state.current = InitialState;
    },
    openWalletConnect: (state, action: PayloadAction<boolean>) => {
      state.openWalletConnect = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(initWallet.pending, (state) => {
        state.init.loading = true;
      })
      .addCase(initWallet.fulfilled, (state, action) => {
        state.init.data = {
          web3Metamask: action.payload.web3Metamask,
          web3WalletConnect: action.payload.web3WalletConnect
        };
        state.init.loading = false;
      })
      .addCase(walletConnectAction.pending, (state) => {
        state.current.loading = true;
      })
      .addCase(walletConnectAction.fulfilled, (state, action) => {
        state.current.data = action.payload;
        state.current.loading = false;
      })
      .addCase(walletConnectAction.rejected, (state, action) => {
        console.log('walletConnectAction.rejected', action)
        state.current.data = undefined;
        state.current.loading = false;
        state.current.error = action.payload || action.error;
      })
      .addCase(getAccountsWallet.pending, (state) => {
        // state.current.loading = true;
      })
      .addCase(getAccountsWallet.fulfilled, (state, action) => {
        state.current.data = action.payload;
        // state.current.loading = false;
      })
    ;
  }
});

export const { disconnect, openWalletConnect } = walletSlice.actions;

export const selectWallet = (state: RootState) => state.wallet.current;
export const selectWalletAddress = (state: RootState) => state.wallet.current.data?.address;
export const selectWeb3Metamask = (state: RootState) => state.wallet.init.data?.web3Metamask;

export const selectWalletType = (state: RootState) => state.wallet.current.data?.walletType;
export const selectWeb3Item = (state: RootState) => {
  if (state.wallet.current.data?.walletType === "metamask")
    return state.wallet.init.data?.web3Metamask;
  return state.wallet.init.data?.web3WalletConnect;
};

export const selectWeb3WalletConnect = (state: RootState) => state.wallet.init.data?.web3WalletConnect;
export const selectWeb3Api = (state: RootState) => {
  return state.wallet.current.data?.connected ? (state.wallet.current.data?.walletType === "walletConnect" ? state.wallet.init.data?.web3WalletConnect : state.wallet.init.data?.web3Metamask) : undefined;
};
export const selectOpenWalletConnect = (state: RootState) => state.wallet.openWalletConnect;

export default walletSlice.reducer;
