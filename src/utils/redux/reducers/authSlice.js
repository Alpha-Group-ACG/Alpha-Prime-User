import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { PURGE } from "redux-persist";
import axiosInstance from "../../axiosInstance";

// Define the login action
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    console.log(credentials);
    try {
      const response = await axiosInstance.post(
        `/auth/login/`,
        credentials.loginData
      );
      console.log(response, "responseresponse");

      return { data: response.data?.data, rememberMe: credentials.rememberMe };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (credentials, thunkAPI) => {
    console.log(credentials);
    try {
      const response = await axiosInstance.post(
        `auth/register/`,
        credentials.registerData
      );
      console.log(response, "responseresponseregister");

      return { data: response.data?.data, rememberMe: credentials.rememberMe };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response);
    }
  }
);

// Create the slice
const initialState = {
  currentUser: null,
  isLoading: false,
  isError: false,
  idToken: null,
  isAuthenticated: false,
  refreshToken: null,
  rememberMe: false,
};

const userData = createSlice({
  name: "user",
  initialState,
  reducers: {
    deAuthenticate: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.idToken = null;
      state.refreshToken = null;
    },
  },
  // Add the login action to extraReducers
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.currentUser = null;
      state.isAuthenticated = false;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      console.log(action, "actionaction");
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

    builder.addCase(PURGE, () => initialState);
  },
  extraReducers: (builder) => {
    builder.addCase(register.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.currentUser = null;
      state.isAuthenticated = false;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      console.log(action, "actionaction");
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

    builder.addCase(PURGE, () => initialState);
  },
});
export const { deAuthenticate } = userData.actions;

export default userData.reducer;
