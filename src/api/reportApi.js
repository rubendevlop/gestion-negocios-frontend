import axiosClient from "./axiosClient.js";

export const reportApi = {
  salesSummary: async () => (await axiosClient.get("/reports/sales-summary")).data.data,
  stockValuation: async () => (await axiosClient.get("/reports/stock-valuation")).data.data,
  debtsSummary: async () => (await axiosClient.get("/reports/debts-summary")).data.data,
  dashboardSummary: async () => (await axiosClient.get("/dashboard/summary")).data.data
};
