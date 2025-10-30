import { createSlice } from '@reduxjs/toolkit';

export interface ModalState {
  isOpen: boolean;
  externalUrl: string;
}

const initialState: ModalState = {
  isOpen: false,
  externalUrl: '',
};

// for external link modal
export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.isOpen = true;
      state.externalUrl = action.payload || '';
    },
    closeModal: (state) => {
      state.isOpen = false;
      state.externalUrl = '';
    },
  },
});

export const { openModal, closeModal } = modalSlice.actions;

export default modalSlice.reducer;
