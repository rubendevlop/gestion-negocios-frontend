import axiosClient from "./axiosClient.js";

export const businessApi = {
  getCurrent: async () => (await axiosClient.get("/businesses/current")).data.data,
  updateCurrent: async (payload) => (await axiosClient.patch("/businesses/current", payload)).data.data
};
