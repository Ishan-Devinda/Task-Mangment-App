import axios, { AxiosError } from "axios";
import { STORAGE_KEYS } from "@/utils/constants";
import {
  getLocalStorageData,
  removeLocalStorageData,
} from "@/utils/localStorageHelper";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 20000,
});

// Request interceptor: attach the JWT (if present) to every request.

axiosInstance.interceptors.request.use((config) => {
  const token = getLocalStorageData<string>(STORAGE_KEYS.TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//Response interceptor

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      removeLocalStorageData(STORAGE_KEYS.TOKEN);
      removeLocalStorageData(STORAGE_KEYS.USER);
      removeLocalStorageData(STORAGE_KEYS.USER_ID);
      if (!window.location.pathname.startsWith("/sign-in")) {
        window.location.replace("/sign-in");
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
