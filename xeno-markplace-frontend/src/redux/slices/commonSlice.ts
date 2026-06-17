import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@redux/store'

export interface CommonState {
  modalState: ModalState,
  pageLoading: boolean,
  backScroll:boolean
}

export interface ModalState {
  type: 'success' | 'error',
  show: boolean,
  message: any,
  onClose?: () => void
}

const initialState: CommonState = {
  modalState: {
    type: 'success',
    show: false,
    message: 'success'
  },
  pageLoading: false,
  backScroll: false
}

const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setModalState: (state, action: PayloadAction<ModalState>) => {
      state.modalState = action.payload;
    },
    setShow: (state, action: PayloadAction<boolean>) => {
      state.modalState.show = action.payload;
    },
    setPageLoading: (state, action: PayloadAction<boolean>) => {
      state.pageLoading = action.payload;
    },
    setStopBackScroll: (state, action: PayloadAction<boolean>) => {
      state.backScroll = action.payload;
    },
  },
})

export const { setModalState, setShow, setPageLoading, setStopBackScroll } = commonSlice.actions

export const selectModalState = (state: RootState) => state.common.modalState
export const selectPageLoading = (state: RootState) => state.common.pageLoading
export const selectStopBAcckScroll = (state: RootState) => state.common.backScroll

export default commonSlice.reducer
