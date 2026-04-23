export { ShoeType, OrderStatus } from "../backend.d";
export type {
  Product,
  CartItem,
  Order,
  UserProfile,
  ProductId,
  OrderId,
} from "../backend.d";
import type { CartItem, Product } from "../backend.d";
import { Theme as BackendTheme } from "../backend.d";

// Extend Theme to include Y2KSpace (added in backend but bindgen not yet regenerated)
export const Theme = {
  ...BackendTheme,
  Y2KSpace: "Y2KSpace" as const,
} as const;

export type Theme = (typeof Theme)[keyof typeof Theme];

export interface CartItemWithProduct {
  cartItem: CartItem;
  product: Product | null;
}
