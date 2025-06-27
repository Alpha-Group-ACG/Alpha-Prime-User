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

function App() {
  axios.defaults.baseURL = API_BASE_URL;
  const { idToken } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    setAuthToken(idToken);
  }, [idToken]);

  const ap_device_id = localStorage.getItem("ap-device-id");
  axiosInstance.defaults.headers.common["ap-device-id"] = ap_device_id;
  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      console.log(error, "error");

      if (error?.response?.status === 401 || error?.response?.status === 403) {
        const errorDetail = error?.response?.data?.detail;

        if (errorDetail === "Invalid token") {
          deAuthenticates(dispatch);
          window.location.reload();
          return Promise.reject(error);
        } else if (
          errorDetail === "You do not have permission to perform this action."
        ) {
          deAuthenticates(dispatch);
          window.location.reload();
          return Promise.reject(error);
        }
      }
      return Promise.reject(error);
    }
  );

  return (
    <div className="App">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
