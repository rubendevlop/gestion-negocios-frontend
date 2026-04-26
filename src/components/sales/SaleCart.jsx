import Button from "../common/Button.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function SaleCart({ items, totals, onRemoveItem, onConfirmSale }) {
  return (
    <div className="panel flex flex-col p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl">Carrito actual</h3>
          <p className="text-sm text-app-muted">Resumen de items y total de la venta.</p>
        </div>
        <span className="rounded-full bg-app-bg px-3 py-1 text-xs font-semibold text-app-muted">
          {items.length} items
        </span>
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-app-line p-5 text-sm text-app-muted">
            Aun no hay productos agregados.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.productId} className="flex items-center justify-between rounded-2xl bg-app-bg/60 p-4">
              <div>
                <p className="font-semibold text-app-text">{item.name}</p>
                <p className="text-sm text-app-muted">
                  {item.quantity} x {formatCurrency(item.unitPrice)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-semibold text-app-text">{formatCurrency(item.quantity * item.unitPrice)}</p>
                <button className="text-xs font-semibold text-app-danger" onClick={() => onRemoveItem(item.productId)} type="button">
                  Quitar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 border-t border-app-line pt-4">
        <div className="mb-4 flex items-center justify-between text-sm text-app-muted">
          <span>Total</span>
          <span className="text-xl font-bold text-app-text">{formatCurrency(totals.total)}</span>
        </div>
        <Button className="w-full" disabled={items.length === 0} onClick={onConfirmSale} type="button">
          Confirmar venta
        </Button>
      </div>
    </div>
  );
}
