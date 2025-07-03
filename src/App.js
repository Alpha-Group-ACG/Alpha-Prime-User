// src/App.js

import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import AppRoutes from "./Routes/Routes";
import axiosInstance, {
  API_BASE_URL,
  setAuthToken,
} from "./utils/axiosInstance";
import { deAuthenticates } from "./utils/redux/deAuthenticater";
import {
  fetchAccountLoginIds,
  setActiveMetricsId,
} from "./utils/redux/reducers/accountMetricsSlice";
import { refreshTokenThunk } from "./utils/redux/reducers/authSlice";

// Axios setup (only runs once)
axiosInstance.defaults.baseURL = API_BASE_URL;
const ap_device_id = localStorage.getItem("ap-device-id");
axiosInstance.defaults.headers.common["ap-device-id"] = ap_device_id;

function App() {
  const dispatch = useDispatch();
  const { idToken, refreshToken, rememberMe } = useSelector(
    (state) => state.auth
  );
  const { loginIds = [], activeMetricsId } = useSelector(
    (state) => state.accountMetrics
  );

  useEffect(() => {
    setAuthToken(idToken);
    if (idToken) {
      dispatch(fetchAccountLoginIds(idToken));
    }
  }, [idToken, dispatch]);

  useEffect(() => {
    if (
      Array.isArray(loginIds) &&
      loginIds.length > 0 &&
      loginIds[0].value &&
      !activeMetricsId
    ) {
      dispatch(setActiveMetricsId(loginIds[0].value));
    }
  }, [loginIds, activeMetricsId, dispatch]);
  useEffect(() => {
    const responseInterceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        console.error("Axios response error:", error);

        if (
          error?.response?.status === 401 ||
          error?.response?.status === 403
        ) {
          const detail = error?.response?.data?.detail;
          if (detail === "Invalid token" || detail === "Not allowed") {
            if (rememberMe) {
              try {
                // Refresh the token
                const refreshResult = await dispatch(
                  refreshTokenThunk({
                    idToken: idToken,
                    refresh_token: refreshToken,
                  })
                ).unwrap();
                // Use the new token from refreshResult
                const newIdToken = refreshResult?.idToken || idToken;
                setAuthToken(newIdToken);
                // Retry original request with new token
                const originalRequest = error.config;
                originalRequest.headers = {
                  ...originalRequest.headers,
                  Authorization: `Bearer ${newIdToken}`,
                };
                return axiosInstance(originalRequest);
              } catch (refreshError) {
                console.error("Refresh token failed:", refreshError);
                dispatch(deAuthenticates(dispatch));
                window.location.reload();
              }
            } else {
              dispatch(deAuthenticates(dispatch));
              window.location.reload();
            }
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [dispatch, refreshToken, rememberMe, idToken]);
  return (
    <div className="App">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
