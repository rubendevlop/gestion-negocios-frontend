import axiosClient from "./axiosClient.js";

export const saleApi = {
  list: async () => (await axiosClient.get("/sales")).data.data,
  create: async (payload) => (await axiosClient.post("/sales", payload)).data.data
};
