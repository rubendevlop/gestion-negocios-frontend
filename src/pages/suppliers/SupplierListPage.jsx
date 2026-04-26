import { useEffect, useState } from "react";
import { supplierApi } from "../../api/supplierApi.js";
import DataTable from "../../components/common/DataTable.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function SupplierListPage() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    const loadSuppliers = async () => {
      const response = await supplierApi.list();
      setSuppliers(response);
    };

    loadSuppliers();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Proveedores</h1>
        <p className="mt-1 text-sm text-app-muted">Base de compras y cuenta corriente de proveedores.</p>
      </div>
      <DataTable
        columns={[
          { key: "name", label: "Nombre" },
          { key: "phone", label: "Telefono" },
          {
            key: "currentBalance",
            label: "Saldo pendiente",
            render: (row) => formatCurrency(row.currentBalance)
          }
        ]}
        rows={suppliers}
      />
    </div>
  );
}
