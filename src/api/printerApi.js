import axiosClient from "./axiosClient.js";

export const printerApi = {
  buildPayload: async (templateType, payload) =>
    (await axiosClient.post(`/printers/${templateType}`, payload)).data.data
};
