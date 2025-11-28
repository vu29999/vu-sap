import axios from "axios";
import { getAppCookie } from "./cookies";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // Backend API URL
  withCredentials: true, // Send cookies when calling API
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to automatically add token
api.interceptors.request.use(
  (config) => {
    try {
      const token = JSON.parse(getAppCookie("access_token"));
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    } catch (error) {
      console.log("AXIOS_NO_AUTHEN", error);
      return config;
    }
  },
  (error) => Promise.reject(error),
);

// Response interceptor to handle 401 unauthorized errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // Check if we're in a browser environment
      if (typeof window !== "undefined") {
        // Store the current URL to redirect back after login (optional)
        localStorage.setItem("redirectAfterLogin", window.location.pathname);

        // Redirect to login page
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export default api;
