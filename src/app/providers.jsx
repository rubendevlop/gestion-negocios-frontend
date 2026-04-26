import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";
import { authApi } from "../api/authApi.js";
import { businessApi } from "../api/businessApi.js";
import { useAuthStore } from "../stores/authStore.js";
import { useBusinessStore } from "../stores/businessStore.js";

const SessionBootstrapper = () => {
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);
  const setBootstrapping = useAuthStore((state) => state.setBootstrapping);
  const setBusinessSettings = useBusinessStore((state) => state.setBusinessSettings);

  useEffect(() => {
    const bootstrap = async () => {
      setBootstrapping(true);

      try {
        const session = await authApi.refresh();
        setSession(session);

        if (session?.activeBusiness?.id) {
          const business = await businessApi.getCurrent();
          setBusinessSettings(business);
        }
      } catch {
        clearSession();
      } finally {
        setBootstrapping(false);
      }
    };

    bootstrap();
  }, [clearSession, setBootstrapping, setBusinessSettings, setSession]);

  return <RouterProvider router={router} />;
};

export const AppProviders = () => <SessionBootstrapper />;
