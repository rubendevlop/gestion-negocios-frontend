import { useEffect, useState } from "react";
import { reportApi } from "../../api/reportApi.js";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function ReportDashboardPage() {
  const [salesSummary, setSalesSummary] = useState(null);
  const [stockValuation, setStockValuation] = useState(null);
  const [debtsSummary, setDebtsSummary] = useState(null);

  useEffect(() => {
    const loadReports = async () => {
      const [sales, stock, debts] = await Promise.all([
        reportApi.salesSummary(),
        reportApi.stockValuation(),
        reportApi.debtsSummary()
      ]);

      setSalesSummary(sales);
      setStockValuation(stock);
      setDebtsSummary(debts);
    };

    loadReports();
  }, []);

  const cards = [
    {
      label: "Ventas acumuladas",
      value: formatCurrency(salesSummary?.totalSales || 0)
    },
    {
      label: "Transacciones",
      value: salesSummary?.totalTransactions || 0
    },
    {
      label: "Stock a costo",
      value: formatCurrency(stockValuation?.totalCost || 0)
    },
    {
      label: "Deuda clientes",
      value: formatCurrency(debtsSummary?.customerDebtTotal || 0)
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Reportes</h1>
        <p className="mt-1 text-sm text-app-muted">Indicadores rapidos para direccion y control operativo.</p>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article key={card.label} className="panel p-5">
            <p className="text-sm text-app-muted">{card.label}</p>
            <p className="mt-3 text-2xl font-bold text-app-text">{card.value}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
