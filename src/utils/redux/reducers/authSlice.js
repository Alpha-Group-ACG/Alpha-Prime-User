import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { PURGE } from "redux-persist";
import axiosInstance from "../../axiosInstance";

// ----------------------------------
// Async Thunks: login and register
// ----------------------------------

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    console.log(credentials, "credentialscredentials");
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
      return thunkAPI.rejectWithValue(error.response);
    }
  }
);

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
      return thunkAPI.rejectWithValue(error.response);
    }
  }
);

// ----------------------------------
// Initial State
// ----------------------------------

const initialState = {
  currentUser: null,
  isLoading: false,
  isError: false,
  isAuthenticated: false,
  idToken: null,
  refreshToken: null,
  rememberMe: false,
};

// ----------------------------------
// Slice
// ----------------------------------

const userData = createSlice({
  name: "user",
  initialState,
  reducers: {
    deAuthenticate: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.idToken = null;
      state.refreshToken = null;
      state.rememberMe = false;
    },
    setAuthData: (state, action) => {
      const {
        currentUser,
        isAuthenticated,
        idToken,
        refreshToken,
        rememberMe,
      } = action.payload;

      state.currentUser = currentUser;
      state.isAuthenticated = isAuthenticated;
      state.idToken = idToken;
      state.refreshToken = refreshToken;
      state.rememberMe = rememberMe;
    },
  },
  extraReducers: (builder) => {
    // -------------------------------
    // Login reducers
    // -------------------------------
    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.currentUser = null;
      state.isAuthenticated = false;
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
      state.currentUser = null;
      state.isAuthenticated = false;
    });

    // -------------------------------
    // Register reducers
    // -------------------------------
    builder.addCase(register.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.currentUser = null;
      state.isAuthenticated = false;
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
      state.currentUser = null;
      state.isAuthenticated = false;
    });

    // -------------------------------
    // PURGE for logout/reset
    // -------------------------------
    builder.addCase(PURGE, () => initialState);
  },
});

// ----------------------------------
// Exports
// ----------------------------------

export const { deAuthenticate, setAuthData } = userData.actions;
export default userData.reducer;
