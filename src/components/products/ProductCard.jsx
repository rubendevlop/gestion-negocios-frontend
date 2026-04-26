import { formatCurrency } from "../../utils/formatCurrency.js";

export default function ProductCard({ product, onSelect }) {
  return (
    <button
      className="panel-muted flex w-full flex-col gap-2 p-4 text-left transition hover:-translate-y-0.5 hover:border-app-accent/40"
      onClick={() => onSelect?.(product)}
      type="button"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-app-text">{product.name}</h3>
          <p className="text-xs uppercase tracking-[0.22em] text-app-muted">{product.internalCode}</p>
        </div>
        <span className="rounded-full bg-app-bg px-3 py-1 text-xs font-semibold text-app-muted">
          Stock {product.stock}
        </span>
      </div>
      <p className="text-lg font-bold text-app-accent">{formatCurrency(product.salePrice)}</p>
    </button>
  );
}
