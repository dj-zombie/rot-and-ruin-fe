import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartDto } from "../types/cart.types";

interface CartStore {
  cart: CartDto | null;
  cartId: string | null;
  setCart: (cart: CartDto) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: null,
      cartId: null,
      setCart: (cart) => set({ cart, cartId: cart.id }),
      clearCart: () => set({ cart: null, cartId: null }),
    }),
    {
      name: "cart-storage",
    },
  ),
);
