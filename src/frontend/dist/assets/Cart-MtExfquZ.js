import { c as useCartStore, j as jsxRuntimeExports, L as Link } from "./index-BRrnniG1.js";
import { L as Layout, S as ShoppingBag, B as Badge } from "./Layout-CjadhSZp.js";
import { a as createLucideIcon, B as Button } from "./log-in-BZI4AmZk.js";
import { S as Separator } from "./separator-Bbwl8fCa.js";
import { S as Skeleton } from "./skeleton-qddkm_O7.js";
import { u as ue } from "./index-d9wbF00e.js";
import { a as useCart, b as useUpdateCartItem, c as useRemoveFromCart, M as Minus, P as Plus } from "./use-cart-5PBRUeZM.js";
import { b as useCheckout, c as useProducts } from "./use-products-Do7ezqcp.js";
import "./index-kbQjYnP0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function CartPage() {
  const { data: cartItems, isLoading } = useCart();
  const storeItems = useCartStore((s) => s.items);
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveFromCart();
  const checkout = useCheckout();
  const { data: allProducts } = useProducts();
  const displayItems = cartItems ?? storeItems;
  function getProductName(productId) {
    const found = allProducts == null ? void 0 : allProducts.find((p) => p.id === productId);
    return found ? found.name : `Product #${productId.toString()}`;
  }
  const subtotalCents = displayItems.reduce(
    (sum, item) => sum + Number(item.snapshotPrice) * Number(item.quantity),
    0
  );
  const taxCents = Math.round(subtotalCents * 0.1);
  const totalCents = subtotalCents + taxCents;
  const itemCount = displayItems.reduce(
    (sum, i) => sum + Number(i.quantity),
    0
  );
  const handleUpdateQty = async (productId, size, qty) => {
    if (qty < 1) return;
    try {
      await updateItem.mutateAsync({ productId, size, quantity: BigInt(qty) });
    } catch {
      ue.error("Could not update quantity.");
    }
  };
  const handleRemove = async (productId, size) => {
    try {
      await removeItem.mutateAsync({ productId, size });
      ue.success("Item removed from cart.");
    } catch {
      ue.error("Could not remove item.");
    }
  };
  const handleCheckout = async () => {
    try {
      const origin = window.location.origin;
      const url = await checkout.mutateAsync({
        successUrl: `${origin}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${origin}/checkout`
      });
      window.location.href = url;
    } catch {
      ue.error("Could not start checkout. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-6 w-6 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground", children: "Your Cart" }),
      itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", "data-ocid": "cart.item_count_badge", children: [
        itemCount,
        " ",
        itemCount === 1 ? "item" : "items"
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "cart.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, i)) }) : displayItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-24 gap-6 text-center",
        "data-ocid": "cart.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-16 w-16 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Your cart is empty" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Explore our Goth/Ghoul and Cutesy collections and add something you love." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "cart.continue_shopping_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", search: {}, children: "Continue Shopping" }) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-3", children: displayItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-4 flex items-start gap-4",
          "data-ocid": `cart.item.${index + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate text-sm", children: getProductName(item.productId) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "Size ",
                  item.size.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  formatPrice(item.snapshotPrice),
                  " each"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Decrease quantity",
                  onClick: () => handleUpdateQty(
                    item.productId,
                    item.size,
                    Number(item.quantity) - 1
                  ),
                  disabled: Number(item.quantity) <= 1 || updateItem.isPending,
                  className: "w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-40 disabled:cursor-not-allowed",
                  "data-ocid": `cart.decrement_button.${index + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3 w-3" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center text-sm font-medium text-foreground", children: item.quantity.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Increase quantity",
                  onClick: () => handleUpdateQty(
                    item.productId,
                    item.size,
                    Number(item.quantity) + 1
                  ),
                  disabled: updateItem.isPending,
                  className: "w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-40",
                  "data-ocid": `cart.increment_button.${index + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right min-w-[72px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: formatPrice(item.snapshotPrice * item.quantity) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Remove item",
                onClick: () => handleRemove(item.productId, item.size),
                disabled: removeItem.isPending,
                className: "shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth disabled:opacity-40",
                "data-ocid": `cart.delete_button.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
              }
            )
          ]
        },
        `${item.productId}-${item.size}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 sticky top-24 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "Subtotal (",
              itemCount,
              " items)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatPrice(BigInt(subtotalCents)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Estimated tax (10%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatPrice(BigInt(taxCents)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground font-semibold text-base", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(BigInt(totalCents)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "lg",
            className: "w-full",
            onClick: handleCheckout,
            disabled: checkout.isPending || displayItems.length === 0,
            "data-ocid": "cart.checkout_button",
            children: checkout.isPending ? "Redirecting..." : "Proceed to Checkout"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            asChild: true,
            className: "w-full",
            "data-ocid": "cart.continue_shopping_link",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", search: {}, children: "Continue Shopping" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Secure checkout powered by Stripe" })
      ] }) })
    ] })
  ] }) });
}
export {
  CartPage as default
};
