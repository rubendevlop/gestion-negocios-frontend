import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productApi } from "../../api/productApi.js";
import ProductCard from "../../components/products/ProductCard.jsx";
import Loading from "../../components/common/Loading.jsx";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await productApi.list();
        setProducts(response);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Productos</h1>
          <p className="mt-1 text-sm text-app-muted">Catalogo operativo del negocio.</p>
        </div>
        <Link className="rounded-2xl bg-app-accent px-4 py-3 text-sm font-semibold text-white" to="/products/new">
          Nuevo producto
        </Link>
      </div>

      {loading ? <Loading message="Cargando productos..." /> : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </section>
    </div>
  );
}
