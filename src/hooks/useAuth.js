import { authApi } from "../api/authApi.js";
import { useAuthStore } from "../stores/authStore.js";

export const useAuth = () => {
  const store = useAuthStore();

  const login = async (payload) => {
    const session = await authApi.login(payload);
    store.setSession(session);
    return session;
  };

  const refresh = async () => {
    try {
      const session = await authApi.refresh();
      store.setSession(session);
      return session;
    } catch (error) {
      store.clearSession();
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      store.clearSession();
    }
  };

  return {
    ...store,
    login,
    refresh,
    logout
  };
};
