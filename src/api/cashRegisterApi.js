import axiosClient from "./axiosClient.js";

export const cashRegisterApi = {
  list: async () => (await axiosClient.get("/cash-registers")).data.data,
  open: async (payload) => (await axiosClient.post("/cash-registers/open", payload)).data.data,
  close: async (cashRegisterId, payload) =>
    (await axiosClient.post(`/cash-registers/${cashRegisterId}/close`, payload)).data.data
};
