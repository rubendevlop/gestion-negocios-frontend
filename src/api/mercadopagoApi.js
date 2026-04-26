import axiosClient from "./axiosClient.js";

export const mercadopagoApi = {
  createSalePreference: async (payload) =>
    (await axiosClient.post("/mercadopago/sales/preference", payload)).data.data
};
