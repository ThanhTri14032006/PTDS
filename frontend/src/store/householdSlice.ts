import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { HouseholdState, Household } from '../types/schema';

const initialState: HouseholdState = {
  households: [],
  selectedHousehold: null,
  filters: {
    name: '',
    cccd: '',
    sbt: '',
    hamlet: '',
    address: ''
  },
  pagination: {
    page: 0,
    rowsPerPage: 20,
    totalRows: 0
  }
};

const householdSlice = createSlice({
  name: 'household',
  initialState,
  reducers: {
    setHouseholds: (state, action: PayloadAction<{ households: Household[]; totalCount: number }>) => {
      state.households = action.payload.households;
      state.pagination.totalRows = action.payload.totalCount;
    },
    setSelectedHousehold: (state, action: PayloadAction<Household | null>) => {
      state.selectedHousehold = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<HouseholdState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setPagination: (state, action: PayloadAction<Partial<HouseholdState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    }
  }
});

export const { setHouseholds, setSelectedHousehold, setFilters, setPagination, clearFilters } = householdSlice.actions;
export default householdSlice.reducer;