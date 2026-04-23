import { j as jsxRuntimeExports, L as Link } from "./index-BRrnniG1.js";
import { B as Button } from "./log-in-BZI4AmZk.js";
import { L as Layout } from "./Layout-CjadhSZp.js";
import { C as CircleX } from "./circle-x-D5C1PLcY.js";
function CheckoutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-2xl mx-auto px-4 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center text-center gap-8",
      "data-ocid": "checkout.cancelled_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-10 w-10 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-3xl font-semibold text-foreground",
              "data-ocid": "checkout.heading",
              children: "Payment cancelled"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed max-w-sm", children: "No worries — your items are still in your cart. You can return and complete your purchase whenever you're ready." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-3 w-full max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              asChild: true,
              className: "w-full",
              "data-ocid": "checkout.return_to_cart_button",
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
              "data-ocid": "checkout.continue_shopping_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", search: {}, children: "Continue Shopping" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground px-3 py-1.5 rounded-full border border-border", children: "Goth/Ghoul" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 h-1 rounded-full bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground px-3 py-1.5 rounded-full border border-border", children: "Cutesy" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your collection is waiting for you." })
      ]
    }
  ) }) });
}
export {
  CheckoutPage as default
};
