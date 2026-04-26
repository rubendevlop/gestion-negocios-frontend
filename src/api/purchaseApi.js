import axiosClient from "./axiosClient.js";

export const purchaseApi = {
  list: async () => (await axiosClient.get("/purchases")).data.data
};
