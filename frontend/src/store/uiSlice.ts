import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UIState } from '../types/schema';

const initialState: UIState = {
  isAddHouseholdModalOpen: false,
  isAddMemberModalOpen: false,
  isDeleteDialogOpen: false,
  isErrorDialogOpen: false,
  errorMessage: '',
  selectedMemberId: null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openAddHouseholdModal: (state) => {
      state.isAddHouseholdModalOpen = true;
    },
    closeAddHouseholdModal: (state) => {
      state.isAddHouseholdModalOpen = false;
    },
    openAddMemberModal: (state) => {
      state.isAddMemberModalOpen = true;
    },
    closeAddMemberModal: (state) => {
      state.isAddMemberModalOpen = false;
    },
    openDeleteDialog: (state, action: PayloadAction<string>) => {
      state.isDeleteDialogOpen = true;
      state.selectedMemberId = action.payload;
    },
    closeDeleteDialog: (state) => {
      state.isDeleteDialogOpen = false;
      state.selectedMemberId = null;
    },
    showErrorDialog: (state, action: PayloadAction<string>) => {
      state.isErrorDialogOpen = true;
      state.errorMessage = action.payload;
    },
    closeErrorDialog: (state) => {
      state.isErrorDialogOpen = false;
      state.errorMessage = '';
    }
  }
});

export const {
  openAddHouseholdModal,
  closeAddHouseholdModal,
  openAddMemberModal,
  closeAddMemberModal,
  openDeleteDialog,
  closeDeleteDialog,
  showErrorDialog,
  closeErrorDialog
} = uiSlice.actions;
export default uiSlice.reducer;