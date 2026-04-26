import axiosClient from "./axiosClient.js";

export const stockApi = {
  listMovements: async () => (await axiosClient.get("/stock")).data.data,
  lowStock: async () => (await axiosClient.get("/stock/low-stock")).data.data
};
