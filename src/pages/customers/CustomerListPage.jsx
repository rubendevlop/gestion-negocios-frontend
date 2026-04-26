import { useEffect, useState } from "react";
import { customerApi } from "../../api/customerApi.js";
import DataTable from "../../components/common/DataTable.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function CustomerListPage() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const loadCustomers = async () => {
      const response = await customerApi.list();
      setCustomers(response);
    };

    loadCustomers();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Clientes</h1>
        <p className="mt-1 text-sm text-app-muted">Listado de clientes, fiados y limites de credito.</p>
      </div>
      <DataTable
        columns={[
          { key: "name", label: "Nombre" },
          { key: "phone", label: "Telefono" },
          {
            key: "currentBalance",
            label: "Saldo",
            render: (row) => formatCurrency(row.currentBalance)
          },
          {
            key: "creditLimit",
            label: "Limite",
            render: (row) => formatCurrency(row.creditLimit)
          }
        ]}
        rows={customers}
      />
    </div>
  );
}
