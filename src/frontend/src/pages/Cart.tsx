import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "../components/layout/Layout";
import {
  useCart,
  useRemoveFromCart,
  useUpdateCartItem,
} from "../hooks/use-cart";
import { useCheckout, useProducts } from "../hooks/use-products";
import { useCartStore } from "../store/cart-store";

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

export default function CartPage() {
  const { data: cartItems, isLoading } = useCart();
  const storeItems = useCartStore((s) => s.items);
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveFromCart();
  const checkout = useCheckout();
  const { data: allProducts } = useProducts();

  const displayItems = cartItems ?? storeItems;

  function getProductName(productId: bigint): string {
    const found = allProducts?.find((p) => p.id === productId);
    return found ? found.name : `Product #${productId.toString()}`;
  }

  const subtotalCents = displayItems.reduce(
    (sum, item) => sum + Number(item.snapshotPrice) * Number(item.quantity),
    0,
  );
  const taxCents = Math.round(subtotalCents * 0.1);
  const totalCents = subtotalCents + taxCents;
  const itemCount = displayItems.reduce(
    (sum, i) => sum + Number(i.quantity),
    0,
  );

  const handleUpdateQty = async (
    productId: bigint,
    size: bigint,
    qty: number,
  ) => {
    if (qty < 1) return;
    try {
      await updateItem.mutateAsync({ productId, size, quantity: BigInt(qty) });
    } catch {
      toast.error("Could not update quantity.");
    }
  };

  const handleRemove = async (productId: bigint, size: bigint) => {
    try {
      await removeItem.mutateAsync({ productId, size });
      toast.success("Item removed from cart.");
    } catch {
      toast.error("Could not remove item.");
    }
  };

  const handleCheckout = async () => {
    try {
      const origin = window.location.origin;
      const url = await checkout.mutateAsync({
        successUrl: `${origin}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${origin}/checkout`,
      });
      window.location.href = url;
    } catch {
      toast.error("Could not start checkout. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="container max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag className="h-6 w-6 text-primary" />
          <h1 className="font-display text-3xl font-semibold text-foreground">
            Your Cart
          </h1>
          {itemCount > 0 && (
            <Badge variant="secondary" data-ocid="cart.item_count_badge">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </Badge>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-4" data-ocid="cart.loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        ) : displayItems.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 gap-6 text-center"
            data-ocid="cart.empty_state"
          >
            <ShoppingBag className="h-16 w-16 text-muted-foreground/40" />
            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground text-sm max-w-xs">
                Explore our Goth/Ghoul and Cutesy collections and add something
                you love.
              </p>
            </div>
            <Button asChild data-ocid="cart.continue_shopping_button">
              <Link to="/" search={{}}>
                Continue Shopping
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-3">
              {displayItems.map((item, index) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="bg-card border border-border rounded-xl p-4 flex items-start gap-4"
                  data-ocid={`cart.item.${index + 1}`}
                >
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate text-sm">
                      {getProductName(item.productId)}
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground">
                        Size {item.size.toString()}
                      </span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">
                        {formatPrice(item.snapshotPrice)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity control */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        handleUpdateQty(
                          item.productId,
                          item.size,
                          Number(item.quantity) - 1,
                        )
                      }
                      disabled={
                        Number(item.quantity) <= 1 || updateItem.isPending
                      }
                      className="w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-40 disabled:cursor-not-allowed"
                      data-ocid={`cart.decrement_button.${index + 1}`}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium text-foreground">
                      {item.quantity.toString()}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        handleUpdateQty(
                          item.productId,
                          item.size,
                          Number(item.quantity) + 1,
                        )
                      }
                      disabled={updateItem.isPending}
                      className="w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-40"
                      data-ocid={`cart.increment_button.${index + 1}`}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Line total */}
                  <div className="shrink-0 text-right min-w-[72px]">
                    <p className="font-semibold text-foreground text-sm">
                      {formatPrice(item.snapshotPrice * item.quantity)}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => handleRemove(item.productId, item.size)}
                    disabled={removeItem.isPending}
                    className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth disabled:opacity-40"
                    data-ocid={`cart.delete_button.${index + 1}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-xl p-6 sticky top-24 space-y-4">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Order Summary
                </h2>
                <Separator />
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-foreground">
                    <span className="text-muted-foreground">
                      Subtotal ({itemCount} items)
                    </span>
                    <span className="font-medium">
                      {formatPrice(BigInt(subtotalCents))}
                    </span>
                  </div>
                  <div className="flex justify-between text-foreground">
                    <span className="text-muted-foreground">
                      Estimated tax (10%)
                    </span>
                    <span className="font-medium">
                      {formatPrice(BigInt(taxCents))}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-foreground font-semibold text-base">
                    <span>Total</span>
                    <span>{formatPrice(BigInt(totalCents))}</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleCheckout}
                  disabled={checkout.isPending || displayItems.length === 0}
                  data-ocid="cart.checkout_button"
                >
                  {checkout.isPending
                    ? "Redirecting..."
                    : "Proceed to Checkout"}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="w-full"
                  data-ocid="cart.continue_shopping_link"
                >
                  <Link to="/" search={{}}>
                    Continue Shopping
                  </Link>
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Secure checkout powered by Stripe
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
