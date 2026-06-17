import {Action, configureStore, ThunkAction} from '@reduxjs/toolkit'
import commonReducer from '@redux/slices/commonSlice'
import walletReducer from '@redux/slices/walletSlice'
import authReducer from '@redux/slices/authSlice'
import nftReducer from '@redux/slices/nftSlice'
import tokenReducer from '@redux/slices/tokenSlice'
import ticketReducer from '@redux/slices/ticketSlice'
import packReducer from '@redux/slices/packSlice'
import userMarketReducer from '@redux/slices/userMarketSlice'
import marketReducer from '@redux/slices/marketSlice'
import marketNftSearchReducer from '@redux/slices/marketNftSearchSlice'
import userNftSlice from '@redux/slices/userNftSlice'
import userMeSlice from '@redux/slices/userMeSlice'
import userNFTSearchReducer from '@redux/slices/userNFTSearchSlice'
import storage from "redux-persist/lib/storage"
import {persistReducer, persistStore} from 'redux-persist'
import thunk from 'redux-thunk'
import {combineReducers} from 'redux'
import initialReducer from '@redux/slices/initialSlice'
import fincodeSlice from "@redux/slices/fincodeSlice";
import paymentSlice from "@redux/slices/paymentSlice";
import modalReducer from "@redux/slices/modalSlice";

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['authUser', 'language']
}

const web3PersistConfig = {
  key: 'web3',
  storage,
  blacklist: ['openWalletConnect', 'init']
}

const rootReducer = combineReducers({
  wallet: persistReducer(web3PersistConfig, walletReducer),
  auth: persistReducer(authPersistConfig, authReducer),
  common: commonReducer,
  nft: nftReducer,
  token: tokenReducer,
  ticket: ticketReducer,
  pack: packReducer,
  userMarket: userMarketReducer,
  market: marketReducer,
  marketNftSearch: marketNftSearchReducer,
  userNft: userNftSlice,
  userMe: userMeSlice,
  userNFTSearch: userNFTSearchReducer,
  initial: initialReducer,
  payment: paymentSlice,
  fincode: fincodeSlice,
  modal: modalReducer
})

export const store = configureStore({
  devTools: process.env.NODE_ENV !== 'production',
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }).concat(thunk),
})

export const persistor = persistStore(store)

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>
