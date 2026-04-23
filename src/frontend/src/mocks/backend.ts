import type { backendInterface, Product, UserProfile, CartItem, Order, UserRole, Theme, ShoeType, OrderStatus, StripeSessionStatus, TransformationOutput } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const gothHeels: Product = {
  id: BigInt(1),
  name: "Midnight Stiletto",
  theme: "GothGhoul" as unknown as Theme,
  shoeType: "Heel" as unknown as ShoeType,
  price: BigInt(12999),
  description: "Sleek black patent leather stilettos with silver skull hardware. A staple for any goth wardrobe.",
  imageUrls: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400"],
  availableSizes: [BigInt(36), BigInt(37), BigInt(38), BigInt(39), BigInt(40)],
  inStock: true,
};

const gothFlats: Product = {
  id: BigInt(2),
  name: "Shadow Creeper",
  theme: "GothGhoul" as unknown as Theme,
  shoeType: "Flat" as unknown as ShoeType,
  price: BigInt(8999),
  description: "Platform creepers with gothic lace detailing and a chunky sole for maximum edge.",
  imageUrls: ["https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400"],
  availableSizes: [BigInt(35), BigInt(36), BigInt(37), BigInt(38), BigInt(39), BigInt(40)],
  inStock: true,
};

const cutesyHeels: Product = {
  id: BigInt(3),
  name: "Candy Bow Kitten",
  theme: "Cutesy" as unknown as Theme,
  shoeType: "Heel" as unknown as ShoeType,
  price: BigInt(10999),
  description: "Pastel pink kitten heels with a sweet grosgrain bow. Adorable and effortlessly chic.",
  imageUrls: ["https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400"],
  availableSizes: [BigInt(35), BigInt(36), BigInt(37), BigInt(38), BigInt(39)],
  inStock: true,
};

const cutesyFlats: Product = {
  id: BigInt(4),
  name: "Blossom Mary Jane",
  theme: "Cutesy" as unknown as Theme,
  shoeType: "Flat" as unknown as ShoeType,
  price: BigInt(7499),
  description: "Soft blush mary janes with floral embroidery. Perfect for sunny days and sweet occasions.",
  imageUrls: ["https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400"],
  availableSizes: [BigInt(35), BigInt(36), BigInt(37), BigInt(38), BigInt(39), BigInt(40), BigInt(41)],
  inStock: true,
};

const y2kHeels: Product = {
  id: BigInt(5),
  name: "Cyber Galaxy Heels",
  theme: "Y2KSpace" as unknown as Theme,
  shoeType: "Heel" as unknown as ShoeType,
  price: BigInt(18000),
  description: "Holographic chrome stilettos with iridescent neon accents. Step into the future.",
  imageUrls: ["https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400"],
  availableSizes: [BigInt(36), BigInt(37), BigInt(38), BigInt(39), BigInt(40)],
  inStock: true,
};

const y2kFlats: Product = {
  id: BigInt(6),
  name: "Nebula Clogs",
  theme: "Y2KSpace" as unknown as Theme,
  shoeType: "Flat" as unknown as ShoeType,
  price: BigInt(13500),
  description: "Translucent platform clogs with cosmic glitter fill. Y2K space vibes, maximum comfort.",
  imageUrls: ["https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400"],
  availableSizes: [BigInt(35), BigInt(36), BigInt(37), BigInt(38), BigInt(39), BigInt(40)],
  inStock: true,
};

const allProducts = [gothHeels, gothFlats, cutesyHeels, cutesyFlats, y2kHeels, y2kFlats];

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  addProduct: async () => BigInt(7),
  addToCart: async () => undefined,
  assignCallerUserRole: async () => undefined,
  checkout: async () => "https://checkout.stripe.com/mock-session",
  clearCart: async () => undefined,
  confirmPayment: async () => undefined,
  createCheckoutSession: async () => "https://checkout.stripe.com/mock-session",
  getCallerUserProfile: async (): Promise<UserProfile | null> => null,
  getCallerUserRole: async (): Promise<UserRole> => "guest" as unknown as UserRole,
  getCart: async (): Promise<Array<CartItem>> => [],
  getProduct: async (id): Promise<Product | null> => allProducts.find(p => p.id === id) ?? null,
  getStripeSessionStatus: async (): Promise<StripeSessionStatus> => ({
    __kind__: "completed",
    completed: { response: "paid" },
  }),
  getUserProfile: async (): Promise<UserProfile | null> => null,
  isCallerAdmin: async () => false,
  isStripeConfigured: async () => true,
  listMyOrders: async (): Promise<Array<Order>> => [],
  listProducts: async (): Promise<Array<Product>> => allProducts,
  listProductsByTheme: async (theme): Promise<Array<Product>> =>
    allProducts.filter(p => p.theme === theme),
  removeFromCart: async () => undefined,
  saveCallerUserProfile: async () => undefined,
  setStripeConfiguration: async () => undefined,
  transform: async (): Promise<TransformationOutput> => ({
    status: BigInt(200),
    body: new Uint8Array(),
    headers: [],
  }),
  updateCartItem: async () => undefined,
  updateOrderStatus: async () => undefined,
  updateProduct: async () => undefined,
};
