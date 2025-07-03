// src/utils/redux/reducers/authSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { PURGE } from "redux-persist";
import axiosInstance from "../../axiosInstance";
import { refreshToken } from "../../apis/auth";

// Async login
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/auth/login/`,
        credentials.loginData
      );
      return {
        data: response.data?.data,
        rememberMe: credentials.rememberMe,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async register
export const register = createAsyncThunk(
  "auth/register",
  async (credentials, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/auth/register/`,
        credentials.registerData
      );
      return {
        data: response.data?.data,
        rememberMe: credentials.rememberMe,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async refresh
export const refreshTokenThunk = createAsyncThunk(
  "auth/refreshToken",
  async ({ idToken, refresh_token }, thunkAPI) => {
    try {
      const response = await refreshToken(idToken, {
        refresh_token,
      });
      return response.data?.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Initial state
const initialState = {
  currentUser: null,
  isLoading: false,
  isError: false,
  isAuthenticated: false,
  idToken: null,
  refreshToken: null,
  rememberMe: false,
};

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    deAuthenticate: (state) => {
      Object.assign(state, initialState);
    },
    setAuthData: (state, action) => {
      const {
        currentUser,
        idToken,
        refreshToken,
        isAuthenticated,
        rememberMe,
      } = action.payload;
      state.currentUser = currentUser;
      state.idToken = idToken;
      state.refreshToken = refreshToken;
      state.isAuthenticated = isAuthenticated;
      state.rememberMe = rememberMe;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      const { data, rememberMe } = action.payload;
      state.isLoading = false;
      state.currentUser = data;
      state.idToken = data.idToken;
      state.refreshToken = data.refreshToken;
      state.isAuthenticated = true;
      state.rememberMe = rememberMe;
    });
    builder.addCase(login.rejected, (state) => {
      state.isLoading = false;
      state.isError = true;
    });

    // Register
    builder.addCase(register.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      const { data, rememberMe } = action.payload;
      state.isLoading = false;
      state.currentUser = data;
      state.idToken = data.idToken;
      state.refreshToken = data.refreshToken;
      state.isAuthenticated = true;
      state.rememberMe = rememberMe;
    });
    builder.addCase(register.rejected, (state) => {
      state.isLoading = false;
      state.isError = true;
    });

    // Refresh
    builder.addCase(refreshTokenThunk.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(refreshTokenThunk.fulfilled, (state, action) => {
      state.idToken = action.payload.idToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
      state.isLoading = false;
    });
    builder.addCase(refreshTokenThunk.rejected, (state) => {
      state.isLoading = false;
      state.isAuthenticated = false;
    });

    // Reset on logout
    builder.addCase(PURGE, () => initialState);
  },
});

export const { deAuthenticate, setAuthData } = authSlice.actions;
export default authSlice.reducer;
