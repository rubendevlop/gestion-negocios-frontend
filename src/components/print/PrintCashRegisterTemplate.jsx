import PrintLayout from "../../layouts/PrintLayout.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function PrintCashRegisterTemplate({ payload }) {
  return (
    <PrintLayout title="Cierre de caja">
      <p>Secuencia: {payload?.document?.sequence}</p>
      <p>Apertura: {formatCurrency(payload?.document?.openingAmount)}</p>
      <p>Esperado: {formatCurrency(payload?.totals?.expected)}</p>
      <p>Real: {formatCurrency(payload?.totals?.real)}</p>
    </PrintLayout>
  );
}
