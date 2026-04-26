import axiosClient from "./axiosClient.js";

export const productApi = {
  list: async (params) => (await axiosClient.get("/products", { params })).data.data,
  create: async (payload) => (await axiosClient.post("/products", payload)).data.data,
  update: async (productId, payload) =>
    (await axiosClient.patch(`/products/${productId}`, payload)).data.data
};
