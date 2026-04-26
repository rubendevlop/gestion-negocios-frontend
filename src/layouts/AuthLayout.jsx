import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="page-shell grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-app-text px-12 py-16 text-white lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,137,59,0.35),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(31,122,93,0.4),transparent_30%)]" />
        <div className="relative z-10 mt-auto max-w-lg">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/65">Gestion comercial</p>
          <h1 className="font-display text-5xl font-semibold leading-tight">
            Base SaaS para comercios argentinos, caja y venta real.
          </h1>
          <p className="mt-6 text-base text-white/70">
            Multiempresa, stock, cuentas corrientes, impresion, Mercado Pago y configuracion por rubro.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </section>
    </div>
  );
}
