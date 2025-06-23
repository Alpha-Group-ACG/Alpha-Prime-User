import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authSlice from "./reducers/authSlice";
import userData from "./reducers/authSlice";
import accountMetricsReducer from "./reducers/accountMetricsSlice";
import accountAnalysisReducer from "./reducers/accountAnalysisSlice";

const persistConfig = {
  key: "acg-prime-user-root",
  storage,
};

const rootReducer = combineReducers({
  auth: userData,
  accountMetrics: accountMetricsReducer,
  accountAnalysis: accountAnalysisReducer,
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
