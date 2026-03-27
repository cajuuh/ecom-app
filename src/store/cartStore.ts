import { create } from "zustand";

import { CartItem, Product } from "../types/product";

type CartStore = {
  items: CartItem[];
  addItem: (product: Product) => void;
  decreaseItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (product) => {
    set((state) => {
      const itemIndex = state.items.findIndex((item) => item.id === product.id);

      if (itemIndex < 0) {
        return {
          items: [...state.items, { ...product, quantity: 1 }],
        };
      }

      const updatedItems = [...state.items];
      const currentItem = updatedItems[itemIndex];

      updatedItems[itemIndex] = {
        ...currentItem,
        quantity: currentItem.quantity + 1,
      };

      return { items: updatedItems };
    });
  },
  decreaseItem: (productId) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.id === productId);

      if (!existingItem) {
        return { items: state.items };
      }

      if (existingItem.quantity === 1) {
        return {
          items: state.items.filter((item) => item.id !== productId),
        };
      }

      return {
        items: state.items.map((item) => {
          if (item.id === productId) {
            return {
              ...item,
              quantity: item.quantity - 1,
            };
          }

          return item;
        }),
      };
    });
  },
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    }));
  },
  clearCart: () => {
    set({ items: [] });
  },
}));
