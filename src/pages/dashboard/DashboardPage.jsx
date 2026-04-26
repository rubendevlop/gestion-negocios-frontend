import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { reportApi } from "../../api/reportApi.js";
import Loading from "../../components/common/Loading.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

const summaryCards = (summary) => [
  {
    label: "Ventas del dia",
    value: formatCurrency(summary?.salesToday?.totalSales || 0)
  },
  {
    label: "Transacciones",
    value: summary?.salesToday?.transactions || 0
  },
  {
    label: "Cajas abiertas",
    value: summary?.openCashRegisters?.length || 0
  },
  {
    label: "Stock critico",
    value: summary?.lowStockProducts?.length || 0
  }
];

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await reportApi.dashboardSummary();
        setSummary(response);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <Loading message="Cargando dashboard..." />;
  }

  const chartData = summary?.topDebtors?.map((debtor) => ({
    name: debtor.name,
    deuda: debtor.currentBalance
  }));

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards(summary).map((card) => (
          <article key={card.label} className="panel p-5">
            <p className="text-sm text-app-muted">{card.label}</p>
            <p className="mt-4 font-display text-3xl font-semibold">{card.value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="panel p-5">
          <div className="mb-6">
            <h2 className="section-title">Principales deudores</h2>
            <p className="mt-1 text-sm text-app-muted">Clientes con mayor saldo pendiente.</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ddd7cb" />
                <XAxis dataKey="name" stroke="#667067" />
                <YAxis stroke="#667067" />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="deuda" fill="#1f7a5d" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel p-5">
          <div className="mb-6">
            <h2 className="section-title">Alertas inmediatas</h2>
            <p className="mt-1 text-sm text-app-muted">Productos que requieren reposicion.</p>
          </div>
          <div className="space-y-3">
            {summary?.lowStockProducts?.length ? (
              summary.lowStockProducts.map((product) => (
                <div key={product._id} className="rounded-2xl bg-app-bg/70 p-4">
                  <p className="font-semibold text-app-text">{product.name}</p>
                  <p className="text-sm text-app-muted">
                    Stock actual {product.stock} / minimo {product.minStock}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-app-muted">No hay alertas de bajo stock.</p>
            )}
          </div>
        </article>
      </section>
    </div>
  );
}
