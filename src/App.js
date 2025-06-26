import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/Routes";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import axiosInstance, {
  API_BASE_URL,
  setAuthToken,
} from "./utils/axiosInstance.js";
import axios from "axios";

function App() {
  axios.defaults.baseURL = API_BASE_URL;
  const { idToken } = useSelector((state) => state.auth);
  useEffect(() => {
    setAuthToken(idToken);
  }, [idToken]);

  const ap_device_id = localStorage.getItem("ap-device-id");
  axiosInstance.defaults.headers.common["ap-device-id"] = ap_device_id;
  return (
    <div className="App">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
