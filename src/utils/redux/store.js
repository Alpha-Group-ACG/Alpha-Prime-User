import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import authSlice from "./reducers/authSlice";
import userData from "./reducers/authSlice";
const persistConfig = {
  key: "acg-prime-user-root",
  storage,
};

// Combine all reducers into a single reducer
const rootReducer = combineReducers({
  // auth: authSlice,
  auth: userData,
});

// Apply persistReducer to the combined reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persister = persistStore(store);

export const clearPersistedData = async () => {
  await persister.purge();
};

export default store;
