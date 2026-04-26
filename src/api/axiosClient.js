import axios from "axios";
import { useAuthStore } from "../stores/authStore.js";

const baseURL = import.meta.env.VITE_API_URL;

const refreshClient = axios.create({
  baseURL,
  withCredentials: true
});

const axiosClient = axios.create({
  baseURL,
  withCredentials: true
});

axiosClient.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes("/auth/")
    ) {
      originalRequest._retry = true;

      try {
        const response = await refreshClient.post("/auth/refresh", {});
        const nextSession = response.data.data;
        useAuthStore.getState().setSession(nextSession);
        originalRequest.headers.Authorization = `Bearer ${nextSession.accessToken}`;
        return axiosClient(originalRequest);
      } catch {
        useAuthStore.getState().clearSession();
      }
    }

    return Promise.reject(error);
  }
);

export { refreshClient };
export default axiosClient;
