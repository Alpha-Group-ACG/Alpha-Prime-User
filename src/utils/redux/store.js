import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import userData from "./reducers/authSlice";
import accountMetricsSlice from "./reducers/accountMetricsSlice";

const persistConfig = {
  key: "acg-prime-user-root",
  storage,
};

const rootReducer = combineReducers({
  auth: userData,
  accountMetrics: accountMetricsSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Needed to work with redux-persist
    }),
});

export const persister = persistStore(store);

export const clearPersistedData = async () => {
  await persister.purge();
};

export default store;
