import { create } from "zustand";
import type { CartItem } from "../backend.d";

interface CartStore {
  items: CartItem[];
  setItems: (items: CartItem[]) => void;
  addItem: (item: CartItem) => void;
  removeItem: (productId: bigint, size: bigint) => void;
  updateItem: (productId: bigint, size: bigint, quantity: bigint) => void;
  clearItems: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],

  setItems: (items) => set({ items }),

  addItem: (newItem) =>
    set((state) => {
      const existing = state.items.find(
        (i) => i.productId === newItem.productId && i.size === newItem.size,
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === newItem.productId && i.size === newItem.size
              ? { ...i, quantity: i.quantity + newItem.quantity }
              : i,
          ),
        };
      }
      return { items: [...state.items, newItem] };
    }),

  removeItem: (productId, size) =>
    set((state) => ({
      items: state.items.filter(
        (i) => !(i.productId === productId && i.size === size),
      ),
    })),

  updateItem: (productId, size, quantity) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.productId === productId && i.size === size ? { ...i, quantity } : i,
      ),
    })),

  clearItems: () => set({ items: [] }),
}));

export function cartItemCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + Number(i.quantity), 0);
}
