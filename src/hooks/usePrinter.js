import { printerApi } from "../api/printerApi.js";

export const usePrinter = () => {
  const buildPayload = async (templateType, payload) => printerApi.buildPayload(templateType, payload);

  const printWindow = () => window.print();

  return {
    buildPayload,
    printWindow
  };
};
