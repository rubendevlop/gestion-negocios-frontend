import { create } from "zustand";

export const useAuthStore = create((set, get) => ({
  accessToken: "",
  user: null,
  activeBusiness: null,
  memberships: [],
  bootstrapping: true,
  setSession: (session) =>
    set({
      accessToken: session?.accessToken || "",
      user: session?.user || null,
      activeBusiness: session?.activeBusiness || null,
      memberships: session?.memberships || [],
      bootstrapping: false
    }),
  clearSession: () =>
    set({
      accessToken: "",
      user: null,
      activeBusiness: null,
      memberships: [],
      bootstrapping: false
    }),
  setBootstrapping: (bootstrapping) => set({ bootstrapping }),
  isAuthenticated: () => Boolean(get().accessToken)
}));
