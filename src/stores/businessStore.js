import { create } from "zustand";

export const useBusinessStore = create((set) => ({
  currentBusiness: null,
  businessSettings: null,
  setCurrentBusiness: (currentBusiness) => set({ currentBusiness }),
  setBusinessSettings: (businessSettings) => set({ businessSettings })
}));
