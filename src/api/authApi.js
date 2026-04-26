import axiosClient, { refreshClient } from "./axiosClient.js";

export const authApi = {
  login: async (payload) => (await refreshClient.post("/auth/login", payload)).data.data,
  register: async (payload) => (await refreshClient.post("/auth/register", payload)).data.data,
  refresh: async () => (await refreshClient.post("/auth/refresh", {})).data.data,
  logout: async () => (await refreshClient.post("/auth/logout", {})).data.data,
  forgotPassword: async (payload) => (await refreshClient.post("/auth/forgot-password", payload)).data.data,
  getCurrentUser: async () => (await axiosClient.get("/users/me")).data.data
};
