import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAccountMetrics } from "../../apis/metrics.js";

// ---------------------------------------------------------------------------
// Async thunk – call the API and put the result into Redux
// ---------------------------------------------------------------------------
export const fetchAccountMetrics = createAsyncThunk(
  "accountMetrics/fetch",
  async ({ idToken, id }, { rejectWithValue }) => {
    try {
      // Call helper and forward just the data
      const metrics = await getAccountMetrics(idToken, id);
      console.log("Data is : ", metrics);
      return metrics?.data;
    } catch (err) {
      // Send a trimmed-down error payload to the rejected case
      return rejectWithValue(err?.response?.data || err.message);
    }
  }
);

// ---------------------------------------------------------------------------
// Slice – holds loading/error flags and the actual metrics
// ---------------------------------------------------------------------------
const accountMetricsSlice = createSlice({
  name: "accountMetrics",
  initialState: {
    isLoading: false,
    isError: false,
    error: null,
    data: null, // metrics often come back as a single object
  },
  reducers: {
    resetAccountMetrics: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.error = null;
      state.data = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccountMetrics.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(fetchAccountMetrics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload; // ← saved in store
      })
      .addCase(fetchAccountMetrics.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload;
      });
  },
});

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------
export const { resetAccountMetrics } = accountMetricsSlice.actions;
export default accountMetricsSlice.reducer;

// Optional selectors (handy in big projects)
export const selectAccountMetrics = (state) => state.accountMetrics.data;
export const selectAccountMetricsError = (state) => state.accountMetrics.error;
export const selectAccountMetricsBusy = (state) =>
  state.accountMetrics.isLoading;
