import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/Routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import axiosInstance, {
  API_BASE_URL,
  setAuthToken,
} from "./utils/axiosInstance.js";
import axios from "axios";
import { deAuthenticates } from "./utils/redux/deAuthenticater.js";
import { fetchAccountLoginIds, setActiveMetricsId } from "./utils/redux/reducers/accountMetricsSlice.js";

// Set axios base URL and interceptors ONCE, outside the component
axios.defaults.baseURL = API_BASE_URL;
const ap_device_id = localStorage.getItem("ap-device-id");
axiosInstance.defaults.headers.common["ap-device-id"] = ap_device_id;
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log(error, "error");
    if (error?.response?.status === 401 || error?.response?.status === 403) {
      const errorDetail = error?.response?.data?.detail;
      if (
        errorDetail === "Invalid token" ||
        errorDetail === "You do not have permission to perform this action."
      ) {
        // Optionally, show a notification here for better UX
        deAuthenticates(window.store.dispatch);
        window.location.reload();
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  }
);

function App() {
  const dispatch = useDispatch();
  const { idToken } = useSelector((state) => state.auth);
  const { loginIds = [], activeMetricsId } = useSelector((state) => state.accountMetrics);
console.log(loginIds,"loginIds")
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

  return (
    <div className="App">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
