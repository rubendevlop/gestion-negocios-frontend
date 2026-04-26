import axiosClient from "./axiosClient.js";

export const supplierApi = {
  list: async () => (await axiosClient.get("/suppliers")).data.data
};
