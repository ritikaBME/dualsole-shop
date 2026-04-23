import { a as useSearch, c as useCartStore, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-BRrnniG1.js";
import { L as Layout, B as Badge, S as ShoppingBag } from "./Layout-CjadhSZp.js";
import { B as Button } from "./log-in-BZI4AmZk.js";
import { S as Separator } from "./separator-Bbwl8fCa.js";
import { S as Skeleton } from "./skeleton-qddkm_O7.js";
import { j as useStripeSessionStatus, k as useOrders } from "./use-products-Do7ezqcp.js";
import { C as CircleCheck } from "./circle-check-DEgN0Bt-.js";
import { P as Package } from "./package-BvEKHGpg.js";
import { C as CircleX } from "./circle-x-D5C1PLcY.js";
import "./index-kbQjYnP0.js";
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function formatDate(timestamp) {
  const ms = Number(timestamp) / 1e6;
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function OrderConfirmationPage() {
  var _a, _b, _c;
  const { session_id: sessionId } = useSearch({ from: "/order-confirmation" });
  const clearItems = useCartStore((s) => s.clearItems);
  const sessionQuery = useStripeSessionStatus(sessionId ?? null);
  const ordersQuery = useOrders();
  const isConfirmed = ((_a = sessionQuery.data) == null ? void 0 : _a.__kind__) === "completed";
  const isFailed = ((_b = sessionQuery.data) == null ? void 0 : _b.__kind__) === "failed";
  const isPending = !sessionQuery.data && !sessionQuery.isError;
  reactExports.useEffect(() => {
    if (isConfirmed) {
      clearItems();
    }
  }, [isConfirmed, clearItems]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-2xl mx-auto px-4 py-16", children: [
    (sessionQuery.isLoading || isPending) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-8",
        "data-ocid": "order_confirmation.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold text-foreground", children: "Confirming your payment…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Please wait while we verify your order with Stripe." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4 mx-auto rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2 mx-auto rounded" })
          ] })
        ]
      }
    ),
    isConfirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-8 text-center",
        "data-ocid": "order_confirmation.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-10 w-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground", children: "Order Confirmed!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed max-w-sm", children: "Your SoleScape order is confirmed and will be on its way soon. Thank you for shopping with us!" })
          ] }),
          ordersQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)) }) : ordersQuery.data && ordersQuery.data.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Your recent orders" })
            ] }),
            ordersQuery.data.slice(0, 3).map((order, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-4 text-left",
                "data-ocid": `order_confirmation.order.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                      "Order #",
                      order.id.toString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(order.createdAt) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      order.items.length,
                      " ",
                      order.items.length === 1 ? "item" : "items"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: formatPrice(order.totalAmount) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: order.status.toString() === "Paid" ? "default" : order.status.toString() === "Failed" ? "destructive" : "secondary",
                        className: "text-xs",
                        children: order.status.toString()
                      }
                    )
                  ] })
                ] })
              },
              order.id.toString()
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                asChild: true,
                className: "flex-1",
                "data-ocid": "order_confirmation.continue_shopping_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", search: {}, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4 mr-2" }),
                  "Continue Shopping"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "lg",
                asChild: true,
                className: "flex-1",
                "data-ocid": "order_confirmation.view_account_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", children: "View Account" })
              }
            )
          ] })
        ]
      }
    ),
    (isFailed || sessionQuery.isError) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-8 text-center",
        "data-ocid": "order_confirmation.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-10 w-10 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground", children: "Payment failed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed max-w-sm", children: isFailed && ((_c = sessionQuery.data) == null ? void 0 : _c.__kind__) === "failed" ? sessionQuery.data.failed.error : "Something went wrong with your payment. Your cart is still intact." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 w-full max-w-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                asChild: true,
                className: "w-full",
                "data-ocid": "order_confirmation.retry_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/cart", children: "Return to Cart" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "lg",
                asChild: true,
                className: "w-full",
                "data-ocid": "order_confirmation.cancel_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", search: {}, children: "Keep Browsing" })
              }
            )
          ] })
        ]
      }
    ),
    !sessionId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-6 text-center",
        "data-ocid": "order_confirmation.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-16 w-16 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold text-foreground", children: "No order found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "This page is shown after completing checkout. Head to your cart to start shopping." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "order_confirmation.go_to_cart_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/cart", children: "Go to Cart" }) })
        ]
      }
    )
  ] }) });
}
export {
  OrderConfirmationPage as default
};
