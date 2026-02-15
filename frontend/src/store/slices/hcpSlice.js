import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  hcps: [],
  searchResults: [],
  loading: false,
  error: null,
};

const hcpSlice = createSlice({
  name: 'hcps',
  initialState,
  reducers: {
    setHCPs: (state, action) => {
      state.hcps = action.payload;
    },
    setSearchResults: (state, action) => {
      state.searchResults = action.payload;
    },
    addHCP: (state, action) => {
      state.hcps.push(action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setHCPs,
  setSearchResults,
  addHCP,
  setLoading,
  setError,
  clearError,
} = hcpSlice.actions;

export default hcpSlice.reducer;
