import { useEffect, useState } from "react";
import { categoryApi } from "../../api/categoryApi.js";
import DataTable from "../../components/common/DataTable.jsx";

export default function CategoryListPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      const response = await categoryApi.list();
      setCategories(response);
    };

    loadCategories();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Categorias</h1>
        <p className="mt-1 text-sm text-app-muted">Clasificacion del catalogo para venta y reposicion.</p>
      </div>
      <DataTable
        columns={[
          { key: "name", label: "Nombre" },
          { key: "description", label: "Descripcion" },
          {
            key: "isActive",
            label: "Estado",
            render: (row) => (row.isActive ? "Activa" : "Inactiva")
          }
        ]}
        rows={categories}
      />
    </div>
  );
}
