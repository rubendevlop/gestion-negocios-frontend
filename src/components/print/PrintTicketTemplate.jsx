import PrintLayout from "../../layouts/PrintLayout.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function PrintTicketTemplate({ payload }) {
  return (
    <PrintLayout title="Ticket de venta">
      <p>{payload?.business?.name}</p>
      <p>{payload?.document?.sequence}</p>
      <hr className="my-3" />
      {payload?.items?.map((item) => (
        <div key={item.productId || item.name} className="mb-2 flex justify-between gap-2">
          <span>
            {item.name} x {item.quantity}
          </span>
          <span>{formatCurrency(item.total)}</span>
        </div>
      ))}
      <hr className="my-3" />
      <div className="flex justify-between font-bold">
        <span>Total</span>
        <span>{formatCurrency(payload?.totals?.total)}</span>
      </div>
    </PrintLayout>
  );
}
