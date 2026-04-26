import { Navigate, Outlet, createBrowserRouter } from "react-router-dom";
import { useAuthStore } from "../stores/authStore.js";
import AuthLayout from "../layouts/AuthLayout.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import LoginPage from "../pages/auth/LoginPage.jsx";
import RegisterPage from "../pages/auth/RegisterPage.jsx";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage.jsx";
import DashboardPage from "../pages/dashboard/DashboardPage.jsx";
import ProductListPage from "../pages/products/ProductListPage.jsx";
import ProductFormPage from "../pages/products/ProductFormPage.jsx";
import CategoryListPage from "../pages/categories/CategoryListPage.jsx";
import SalePointPage from "../pages/sales/SalePointPage.jsx";
import CashRegisterPage from "../pages/cashRegister/CashRegisterPage.jsx";
import SupplierListPage from "../pages/suppliers/SupplierListPage.jsx";
import CustomerListPage from "../pages/customers/CustomerListPage.jsx";
import BusinessSettingsPage from "../pages/settings/BusinessSettingsPage.jsx";
import ReportDashboardPage from "../pages/reports/ReportDashboardPage.jsx";

const ProtectedRoute = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  const bootstrapping = useAuthStore((state) => state.bootstrapping);

  if (bootstrapping) {
    return <div className="p-10 text-center text-sm text-app-muted">Cargando sesion...</div>;
  }

  return accessToken ? <Outlet /> : <Navigate to="/login" replace />;
};

const GuestRoute = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  return accessToken ? <Navigate to="/" replace /> : <Outlet />;
};

export const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
          { path: "/forgot-password", element: <ForgotPasswordPage /> }
        ]
      }
    ]
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: "products", element: <ProductListPage /> },
          { path: "products/new", element: <ProductFormPage /> },
          { path: "categories", element: <CategoryListPage /> },
          { path: "sales/point", element: <SalePointPage /> },
          { path: "cash-register", element: <CashRegisterPage /> },
          { path: "suppliers", element: <SupplierListPage /> },
          { path: "customers", element: <CustomerListPage /> },
          { path: "reports", element: <ReportDashboardPage /> },
          { path: "settings/business", element: <BusinessSettingsPage /> }
        ]
      }
    ]
  }
]);
