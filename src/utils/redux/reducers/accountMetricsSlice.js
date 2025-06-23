import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAccountMetrics, getBalanceEquity } from "../../apis/metrics.js";
import { getAccountAnalysis } from "../../apis/accountAnalysis.js";

export const fetchAccountMetrics = createAsyncThunk(
  "accountMetrics/fetch",
  async ({ idToken, id }, { rejectWithValue }) => {
    try {
      console.log(idToken, id, "idToken, id");
      // Fetch all metrics concurrently
      const [metrics, balanceEquity, accountAnalysis] = await Promise.all([
        getAccountMetrics(idToken, id),
        getBalanceEquity(idToken, id),
        getAccountAnalysis(idToken, id),
      ]);
      // Return structured data object
      return {
        metrics: metrics?.data,
        balanceEquity: balanceEquity?.data,
        accountAnalysis: accountAnalysis?.data,
      };
    } catch (err) {
      // Send a trimmed-down error payload to the rejected case
      return rejectWithValue(err?.response?.data || err.message);
    }
  }
);

const accountMetricsSlice = createSlice({
  name: "accountMetrics",
  initialState: {
    isLoading: false,
    isError: false,
    error: null,
    data: {
      metrics: null,
      balanceEquity: null,
      accountAnalysis: null,
    },
    activeMetricsId: null,
  },
  reducers: {
    setActiveMeticsId: (state, action) => {
      state.activeMetricsId = action.payload;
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
        state.data = {
          metrics: action.payload.metrics,
          balanceEquity: action.payload.balanceEquity,
          accountAnalysis: action.payload.accountAnalysis,
        };
      })
      .addCase(fetchAccountMetrics.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload;
        state.data = {
          metrics: null,
          balanceEquity: null,
          accountAnalysis: null,
        };
      });
  },
});

export const { setActiveMeticsId } = accountMetricsSlice.actions;
export default accountMetricsSlice.reducer;
