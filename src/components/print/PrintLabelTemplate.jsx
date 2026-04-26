import PrintLayout from "../../layouts/PrintLayout.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function PrintLabelTemplate({ payload }) {
  return (
    <PrintLayout title="Etiqueta">
      <p className="text-center font-bold">{payload?.document?.name}</p>
      <p className="mt-2 text-center text-lg font-bold">{formatCurrency(payload?.totals?.price)}</p>
      <p className="mt-2 text-center">{payload?.meta?.barcode}</p>
    </PrintLayout>
  );
}
