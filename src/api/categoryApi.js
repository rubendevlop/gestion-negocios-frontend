import axiosClient from "./axiosClient.js";

export const categoryApi = {
  list: async () => (await axiosClient.get("/categories")).data.data
};
