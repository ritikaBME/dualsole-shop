import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle2, Package, ShoppingBag, XCircle } from "lucide-react";
import { useEffect } from "react";
import { Layout } from "../components/layout/Layout";
import { useOrders, useStripeSessionStatus } from "../hooks/use-products";
import { useCartStore } from "../store/cart-store";

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function OrderConfirmationPage() {
  const { session_id: sessionId } = useSearch({ from: "/order-confirmation" });
  const clearItems = useCartStore((s) => s.clearItems);

  const sessionQuery = useStripeSessionStatus(sessionId ?? null);
  const ordersQuery = useOrders();

  const isConfirmed = sessionQuery.data?.__kind__ === "completed";
  const isFailed = sessionQuery.data?.__kind__ === "failed";
  const isPending = !sessionQuery.data && !sessionQuery.isError;

  // Clear cart on confirmed payment
  useEffect(() => {
    if (isConfirmed) {
      clearItems();
    }
  }, [isConfirmed, clearItems]);

  return (
    <Layout>
      <div className="container max-w-2xl mx-auto px-4 py-16">
        {/* Loading state */}
        {(sessionQuery.isLoading || isPending) && (
          <div
            className="flex flex-col items-center gap-8"
            data-ocid="order_confirmation.loading_state"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
            <div className="text-center space-y-2">
              <h1 className="font-display text-2xl font-semibold text-foreground">
                Confirming your payment…
              </h1>
              <p className="text-muted-foreground text-sm">
                Please wait while we verify your order with Stripe.
              </p>
            </div>
            <div className="w-full space-y-3">
              <Skeleton className="h-6 w-3/4 mx-auto rounded" />
              <Skeleton className="h-4 w-1/2 mx-auto rounded" />
            </div>
          </div>
        )}

        {/* Success state */}
        {isConfirmed && (
          <div
            className="flex flex-col items-center gap-8 text-center"
            data-ocid="order_confirmation.success_state"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl font-semibold text-foreground">
                Order Confirmed!
              </h1>
              <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
                Your SoleScape order is confirmed and will be on its way soon.
                Thank you for shopping with us!
              </p>
            </div>

            {/* Recent orders */}
            {ordersQuery.isLoading ? (
              <div className="w-full space-y-3">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-20 rounded-xl" />
                ))}
              </div>
            ) : (
              ordersQuery.data &&
              ordersQuery.data.length > 0 && (
                <div className="w-full space-y-3">
                  <div className="flex items-center gap-2 text-left">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Your recent orders
                    </span>
                  </div>
                  {ordersQuery.data.slice(0, 3).map((order, index) => (
                    <div
                      key={order.id.toString()}
                      className="bg-card border border-border rounded-xl p-4 text-left"
                      data-ocid={`order_confirmation.order.${index + 1}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            Order #{order.id.toString()}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(order.createdAt)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {order.items.length}{" "}
                            {order.items.length === 1 ? "item" : "items"}
                          </p>
                        </div>
                        <div className="text-right shrink-0 space-y-1">
                          <p className="font-semibold text-foreground text-sm">
                            {formatPrice(order.totalAmount)}
                          </p>
                          <Badge
                            variant={
                              order.status.toString() === "Paid"
                                ? "default"
                                : order.status.toString() === "Failed"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className="text-xs"
                          >
                            {order.status.toString()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            <Separator className="w-full" />

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button
                size="lg"
                asChild
                className="flex-1"
                data-ocid="order_confirmation.continue_shopping_button"
              >
                <Link to="/" search={{}}>
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Continue Shopping
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="flex-1"
                data-ocid="order_confirmation.view_account_button"
              >
                <Link to="/account">View Account</Link>
              </Button>
            </div>
          </div>
        )}

        {/* Failed state */}
        {(isFailed || sessionQuery.isError) && (
          <div
            className="flex flex-col items-center gap-8 text-center"
            data-ocid="order_confirmation.error_state"
          >
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
              <XCircle className="h-10 w-10 text-destructive" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl font-semibold text-foreground">
                Payment failed
              </h1>
              <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
                {isFailed && sessionQuery.data?.__kind__ === "failed"
                  ? sessionQuery.data.failed.error
                  : "Something went wrong with your payment. Your cart is still intact."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
              <Button
                size="lg"
                asChild
                className="w-full"
                data-ocid="order_confirmation.retry_button"
              >
                <Link to="/cart">Return to Cart</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="w-full"
                data-ocid="order_confirmation.cancel_button"
              >
                <Link to="/" search={{}}>
                  Keep Browsing
                </Link>
              </Button>
            </div>
          </div>
        )}

        {/* No session_id */}
        {!sessionId && (
          <div
            className="flex flex-col items-center gap-6 text-center"
            data-ocid="order_confirmation.empty_state"
          >
            <Package className="h-16 w-16 text-muted-foreground/40" />
            <div className="space-y-2">
              <h1 className="font-display text-2xl font-semibold text-foreground">
                No order found
              </h1>
              <p className="text-muted-foreground text-sm max-w-xs">
                This page is shown after completing checkout. Head to your cart
                to start shopping.
              </p>
            </div>
            <Button asChild data-ocid="order_confirmation.go_to_cart_button">
              <Link to="/cart">Go to Cart</Link>
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
