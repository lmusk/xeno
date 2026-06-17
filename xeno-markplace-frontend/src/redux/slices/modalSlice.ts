import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

interface IAppModal {
  children: any;
  requestOpen: string;
  show?: boolean;
  classWrapper: string;
  afterOpenModal?: () => void;
  closeModal?: () => void;
}

type ModalState = {
  appModal?: IAppModal
}

const initialState: ModalState = {};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openAppModal: (state, action: PayloadAction<IAppModal>) => {
      if (!state.appModal?.show) {
        state.appModal = { ...action.payload, show: true };
      }
    },
    closeAppModal: (state, action: PayloadAction) => {
      state.appModal = undefined;
    }
  },
  extraReducers: (builder) => {
  }
});
export const { openAppModal, closeAppModal } = modalSlice.actions;

export const selectAppModal = (state: RootState) => state.modal.appModal;

export default modalSlice.reducer;
