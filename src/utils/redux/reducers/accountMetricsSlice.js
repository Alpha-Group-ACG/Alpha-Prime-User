import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAccountAnalysis,
  getAccountLoginIds,
  getAccountMetrics,
  getBalanceEquity,
} from "../../apis/metrics.js";

export const fetchAccountMetrics = createAsyncThunk(
  "accountMetrics/fetch",
  async ({ idToken, id }, { rejectWithValue }) => {
    try {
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
export const fetchAccountLoginIds = createAsyncThunk(
  "accountMetrics/fetchLoginIds",
  async ({ idToken }, { rejectWithValue }) => {
    try {
      // Fetch all metrics concurrently
      const response = await getAccountLoginIds(idToken);

      // Return structured data object
      return response.data;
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
    loginIds: [],
    isLoginIdsLoading: false,
    isLoginIdsError: false,
    loginIdsError: null,
    activeMetricsId: null,
    tradingDetails: null,
  },
  reducers: {
    setActiveMetricsId: (state, action) => {
      state.activeMetricsId = action.payload;
    },
    setTradingDetails: (state, action) => {
      state.tradingDetails = action.payload;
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
      })
      // Handle loginIds fetch
      .addCase(fetchAccountLoginIds.pending, (state) => {
        state.isLoginIdsLoading = true;
        state.isLoginIdsError = false;
        state.loginIdsError = null;
      })
      .addCase(fetchAccountLoginIds.fulfilled, (state, action) => {
        state.isLoginIdsLoading = false;
        state.loginIds = action.payload;
      })
      .addCase(fetchAccountLoginIds.rejected, (state, action) => {
        state.isLoginIdsLoading = false;
        state.isLoginIdsError = true;
        state.loginIdsError = action.payload;
        state.loginIds = [];
      });
  },
});

export const { setActiveMetricsId, setTradingDetails } =
  accountMetricsSlice.actions;
export default accountMetricsSlice.reducer;
