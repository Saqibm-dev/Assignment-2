import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  interactions: [],
  currentInteraction: null,
  loading: false,
  error: null,
};

const interactionSlice = createSlice({
  name: 'interactions',
  initialState,
  reducers: {
    setInteractions: (state, action) => {
      state.interactions = action.payload;
    },
    addInteraction: (state, action) => {
      state.interactions.push(action.payload);
      state.currentInteraction = action.payload;
    },
    updateInteraction: (state, action) => {
      const index = state.interactions.findIndex(
        (i) => i.id === action.payload.id
      );
      if (index !== -1) {
        state.interactions[index] = action.payload;
      }
      state.currentInteraction = action.payload;
    },
    setCurrentInteraction: (state, action) => {
      state.currentInteraction = action.payload;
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
  setInteractions,
  addInteraction,
  updateInteraction,
  setCurrentInteraction,
  setLoading,
  setError,
  clearError,
} = interactionSlice.actions;

export default interactionSlice.reducer;
