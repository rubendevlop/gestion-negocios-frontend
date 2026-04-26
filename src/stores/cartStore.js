import { create } from "zustand";
import { calculateCartTotals } from "../utils/calculateTotals.js";

export const useCartStore = create((set, get) => ({
  items: [],
  addItem: (product) => {
    const currentItems = get().items;
    const existingItem = currentItems.find((item) => item.productId === product.productId);

    if (existingItem) {
      set({
        items: currentItems.map((item) =>
          item.productId === product.productId
            ? {
                ...item,
                quantity: Number((item.quantity + product.quantity).toFixed(3))
              }
            : item
        )
      });
      return;
    }

    set({
      items: [...currentItems, product]
    });
  },
  updateQuantity: (productId, quantity) =>
    set({
      items: get().items.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    }),
  removeItem: (productId) =>
    set({
      items: get().items.filter((item) => item.productId !== productId)
    }),
  clearCart: () => set({ items: [] }),
  totals: () => calculateCartTotals(get().items)
}));
