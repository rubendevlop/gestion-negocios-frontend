import axiosClient from "./axiosClient.js";

export const userApi = {
  list: async () => (await axiosClient.get("/users")).data.data
};
