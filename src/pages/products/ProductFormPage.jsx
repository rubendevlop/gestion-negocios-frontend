import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../../components/products/ProductForm.jsx";
import { productApi } from "../../api/productApi.js";

export default function ProductFormPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setIsSubmitting(true);

    try {
      await productApi.create(values);
      navigate("/products");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="panel p-6">
      <div className="mb-6">
        <h1 className="section-title">Nuevo producto</h1>
        <p className="mt-1 text-sm text-app-muted">Alta rapida con los campos minimos del catalogo.</p>
      </div>
      <ProductForm isSubmitting={isSubmitting} onSubmit={handleSubmit} />
    </div>
  );
}
