// slices/accountAnalysisSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAccountAnalysis } from "../../apis/accountAnalysis";

// -----------------------------
// Thunk to fetch account analysis
// -----------------------------
export const fetchAccountAnalysis = createAsyncThunk(
  "accountAnalysis/fetch",
  async ({ idToken, id }, { rejectWithValue }) => {
    try {
      const accountAnalysis = await getAccountAnalysis(idToken, id);
      return accountAnalysis?.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

// -----------------------------
// Slice
// -----------------------------
const accountAnalysisSlice = createSlice({
  name: "accountAnalysis",
  initialState: {
    data: null,
    isLoading: false,
    isError: false,
    error: null,
  },
  reducers: {
    resetAccountAnalysis: (state) => {
      state.data = null;
      state.isLoading = false;
      state.isError = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccountAnalysis.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(fetchAccountAnalysis.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchAccountAnalysis.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload;
      });
  },
});

// -----------------------------
// Exports
// -----------------------------
export const { resetAccountAnalysis } = accountAnalysisSlice.actions;
export default accountAnalysisSlice.reducer;

// Selectors (Optional)
export const selectAccountAnalysis = (state) => state.accountAnalysis.data;
export const selectAccountAnalysisLoading = (state) =>
  state.accountAnalysis.isLoading;
export const selectAccountAnalysisError = (state) =>
  state.accountAnalysis.error;
