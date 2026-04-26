import { useEffect, useMemo, useState } from "react";
import { productApi } from "../../api/productApi.js";
import { saleApi } from "../../api/saleApi.js";
import { useCartStore } from "../../stores/cartStore.js";
import ProductSearch from "../../components/sales/ProductSearch.jsx";
import ProductCard from "../../components/products/ProductCard.jsx";
import PaymentMethodSelector from "../../components/sales/PaymentMethodSelector.jsx";
import SaleCart from "../../components/sales/SaleCart.jsx";
import BarcodeInput from "../../components/products/BarcodeInput.jsx";
import { useBarcodeScanner } from "../../hooks/useBarcodeScanner.js";

export default function SalePointPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [barcode, setBarcode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totals = useCartStore((state) => state.totals());

  useEffect(() => {
    const loadProducts = async () => {
      const response = await productApi.list({ quickSale: true });
      setProducts(response);
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        [product.name, product.internalCode, product.barcode]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(search.toLowerCase()))
      ),
    [products, search]
  );

  const handleAddProduct = (product) => {
    addItem({
      productId: product._id,
      name: product.name,
      quantity: 1,
      unitPrice: product.salePrice
    });
  };

  const handleConfirmSale = async () => {
    await saleApi.create({
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice
      })),
      payments: [
        {
          method: paymentMethod,
          amount: totals.total
        }
      ]
    });

    clearCart();
  };

  const handleBarcodeSearch = () => {
    const product = products.find((item) => item.barcode === barcode || item.internalCode === barcode);

    if (product) {
      handleAddProduct(product);
      setBarcode("");
    }
  };

  useBarcodeScanner((value) => {
    setBarcode(value);
    const product = products.find((item) => item.barcode === value || item.internalCode === value);
    if (product) {
      handleAddProduct(product);
    }
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-4">
        <div>
          <h1 className="section-title">Punto de venta</h1>
          <p className="mt-1 text-sm text-app-muted">Venta rapida por busqueda, codigo o productos destacados.</p>
        </div>
        <BarcodeInput onChange={setBarcode} onSubmit={handleBarcodeSearch} value={barcode} />
        <ProductSearch onChange={setSearch} value={search} />
        <PaymentMethodSelector onChange={setPaymentMethod} value={paymentMethod} />
        <div className="grid gap-4 md:grid-cols-2">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} onSelect={handleAddProduct} product={product} />
          ))}
        </div>
      </section>

      <section>
        <SaleCart items={items} onConfirmSale={handleConfirmSale} onRemoveItem={removeItem} totals={totals} />
      </section>
    </div>
  );
}
