import { NavLink, Outlet } from "react-router-dom";
import { useUiStore } from "../stores/uiStore.js";
import { useAuth } from "../hooks/useAuth.js";

const navigationItems = [
  { to: "/", label: "Dashboard" },
  { to: "/sales/point", label: "Punto de venta" },
  { to: "/cash-register", label: "Caja" },
  { to: "/products", label: "Productos" },
  { to: "/categories", label: "Categorias" },
  { to: "/suppliers", label: "Proveedores" },
  { to: "/customers", label: "Clientes" },
  { to: "/reports", label: "Reportes" },
  { to: "/settings/business", label: "Configuracion" }
];

export default function DashboardLayout() {
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const { activeBusiness, user, logout } = useAuth();

  return (
    <div className="page-shell min-h-screen">
      <div className="mx-auto flex max-w-[1600px] gap-6 px-4 py-4 lg:px-6">
        <aside
          className={`panel ${
            sidebarOpen ? "fixed inset-y-4 left-4 z-40 block lg:sticky" : "hidden"
          } h-[calc(100vh-2rem)] w-72 shrink-0 overflow-hidden p-4 transition lg:left-auto lg:z-auto ${
            sidebarOpen ? "lg:block" : "lg:hidden"
          }`}
        >
          <div className="mb-8 rounded-3xl bg-app-text p-5 text-white">
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">Negocio activo</p>
            <h2 className="mt-3 font-display text-2xl">{activeBusiness?.name || "Sin negocio"}</h2>
            <p className="mt-2 text-sm text-white/70">{activeBusiness?.role || "sin rol"}</p>
          </div>

          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? "bg-app-accent text-white" : "text-app-text hover:bg-app-line/60"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1">
          <header className="panel-muted mb-6 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-app-muted">Operacion diaria</p>
              <h1 className="font-display text-2xl text-app-text">Gestion Comercial</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="rounded-2xl border border-app-line px-4 py-2 text-sm font-semibold text-app-text lg:hidden"
                onClick={toggleSidebar}
                type="button"
              >
                Menu
              </button>
              <div className="text-right">
                <p className="text-sm font-semibold text-app-text">
                  {user?.firstName} {user?.lastName}
                </p>
                <button className="text-xs font-medium text-app-muted" onClick={logout} type="button">
                  Cerrar sesion
                </button>
              </div>
            </div>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  );
}
