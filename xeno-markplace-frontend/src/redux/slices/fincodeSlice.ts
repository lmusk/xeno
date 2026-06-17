import {createSlice} from "@reduxjs/toolkit";
import {RootState} from "@redux/store";

interface FincodeState {
  fincode: any,
}

const initialState: FincodeState = {
  fincode: null
}

const fincodeSlice = createSlice({
  name: "fincode",
  initialState,
  reducers: {
    initFincode: (state, action) => {
      state.fincode = action.payload;
    },
  },
})

export const {initFincode} = fincodeSlice.actions

export const selectFincode = (state: RootState) => state.fincode.fincode

export default fincodeSlice.reducer
