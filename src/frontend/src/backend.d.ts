import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: ProductId;
    theme: Theme;
    inStock: boolean;
    imageUrls: Array<string>;
    name: string;
    shoeType: ShoeType;
    description: string;
    availableSizes: Array<bigint>;
    price: bigint;
}
export type OrderId = bigint;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface CartItem {
    size: bigint;
    snapshotPrice: bigint;
    productId: ProductId;
    quantity: bigint;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    customerPrincipal: UserId;
    createdAt: Timestamp;
    totalAmount: bigint;
    items: Array<CartItem>;
    stripeSessionId: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type UserId = Principal;
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export type ProductId = bigint;
export interface UserProfile {
    displayName: string;
    email: string;
    registeredAt: Timestamp;
}
export enum OrderStatus {
    Failed = "Failed",
    Paid = "Paid",
    Pending = "Pending"
}
export enum ShoeType {
    Flat = "Flat",
    Heel = "Heel"
}
export enum Theme {
    Y2KSpace = "Y2KSpace",
    Cutesy = "Cutesy",
    GothGhoul = "GothGhoul"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(name: string, theme: Theme, shoeType: ShoeType, price: bigint, description: string, imageUrls: Array<string>, availableSizes: Array<bigint>, inStock: boolean): Promise<ProductId>;
    addToCart(productId: ProductId, size: bigint, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkout(successUrl: string, cancelUrl: string): Promise<string>;
    clearCart(): Promise<void>;
    confirmPayment(stripeSessionId: string): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Array<CartItem>>;
    getProduct(id: ProductId): Promise<Product | null>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: UserId): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listMyOrders(): Promise<Array<Order>>;
    listProducts(): Promise<Array<Product>>;
    listProductsByTheme(theme: Theme): Promise<Array<Product>>;
    removeFromCart(productId: ProductId, size: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCartItem(productId: ProductId, size: bigint, quantity: bigint): Promise<void>;
    updateOrderStatus(orderId: OrderId, status: OrderStatus): Promise<void>;
    updateProduct(product: Product): Promise<void>;
}
