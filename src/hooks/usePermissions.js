import { useAuthStore } from "../stores/authStore.js";
import { hasPermission } from "../utils/permissions.js";

export const usePermissions = () => {
  const activeBusiness = useAuthStore((state) => state.activeBusiness);
  const permissions = activeBusiness?.permissions || [];

  return {
    permissions,
    hasPermission: (requiredPermission) => hasPermission(permissions, requiredPermission)
  };
};
