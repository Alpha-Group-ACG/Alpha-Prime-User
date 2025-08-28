import axios from "axios";

// Environment URLs mapping
const ENV_URLS = {
  development: "http://3.11.113.147",
  production: "https://api.alphaprimemarkets.com",
  uat: "http://3.11.113.147",
  legacy: "http://3.11.113.147", // For reference
};

// Dynamically determine the base URL based on hostname
export const API_BASE_URL = (() => {
  const { hostname } = window.location;

  // Local development
  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "3.8.8.115" || 
    hostname === "13.134.46.50"
  ) {
    console.log("Running in local development environment");
    return ENV_URLS.development;
  }

  // UAT environment
  if (hostname === "user-uat.alpha-prime.com") {
    console.log("Running in UAT environment");
    return ENV_URLS.uat;
  }

  // Production environment
  if (
    hostname === "app.alpha-prime.com" ||
    hostname === "backend.alpha-prime-admin.com"
  ) {
    console.log("Running in production environment");
    return ENV_URLS.production;
  }

  // Default to production
  console.log("Running in default (production) environment");
  return ENV_URLS.production;
})();

// Create an Axios instance with the selected base URL
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Set or remove the Authorization token for the Axios instance
export const setAuthToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common["Authorization"];
  }
};

// Request interceptor (customize as needed)
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor (customize as needed)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;
