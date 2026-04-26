const paymentMethods = [
  { value: "cash", label: "Efectivo" },
  { value: "bank_transfer", label: "Transferencia" },
  { value: "card", label: "Tarjeta" },
  { value: "mercadopago", label: "Mercado Pago" },
  { value: "current_account", label: "Cuenta corriente" }
];

export default function PaymentMethodSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {paymentMethods.map((method) => (
        <button
          key={method.value}
          className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition ${
            value === method.value
              ? "border-app-accent bg-app-accent text-white"
              : "border-app-line bg-white text-app-text"
          }`}
          onClick={() => onChange(method.value)}
          type="button"
        >
          {method.label}
        </button>
      ))}
    </div>
  );
}
