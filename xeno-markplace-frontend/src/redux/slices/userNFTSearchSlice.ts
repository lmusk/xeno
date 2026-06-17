import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {  RootState } from "@redux/store";
import { INFTType, NFTType } from "@constants/NFTType";

interface State {
  searchParams?: {nftType: INFTType, page: number, pageSize: number}
}

const initialState: State = {
};

const userNFTSearchSlice = createSlice({
  name: "userNFTSearch",
  initialState,
  reducers: {
    setSearchParams: (state, action: PayloadAction<{nftType: INFTType, page: number, pageSize: number}>) => {
      state.searchParams = action.payload;
    },
  },
  extraReducers: (builder) => {
  }
});

export const { setSearchParams } = userNFTSearchSlice.actions;
export const selectUserNFTSearchParams = (state: RootState) => state.userNFTSearch.searchParams;
export default userNFTSearchSlice.reducer;
