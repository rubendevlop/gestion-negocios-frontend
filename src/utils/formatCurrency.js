export const formatCurrency = (amount, currency = import.meta.env.VITE_DEFAULT_CURRENCY || "ARS") =>
  new Intl.NumberFormat(import.meta.env.VITE_DEFAULT_LOCALE || "es-AR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2
  }).format(Number(amount || 0));
