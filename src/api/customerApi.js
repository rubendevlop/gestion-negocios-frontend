import axiosClient from "./axiosClient.js";

export const customerApi = {
  list: async () => (await axiosClient.get("/customers")).data.data
};
