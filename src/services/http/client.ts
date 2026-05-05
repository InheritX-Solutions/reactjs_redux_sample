import axios from "axios";
import { tokenStorage } from "@/services/storage/token-storage";

const baseURL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001/api";

export const httpClient = axios.create({
  baseURL,
  timeout: 15_000,
});

httpClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clear();
    }

    return Promise.reject({
      status: error.response?.status ?? 500,
      message: error.response?.data?.message ?? "Unexpected server error",
      details: error.response?.data ?? null,
    });
  },
);
