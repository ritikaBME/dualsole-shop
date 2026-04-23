import { b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-BRrnniG1.js";
import { L as Layout, B as Badge, S as ShoppingBag } from "./Layout-CjadhSZp.js";
import { a as createLucideIcon, B as Button } from "./log-in-BZI4AmZk.js";
import { S as Skeleton } from "./skeleton-qddkm_O7.js";
import { u as ue } from "./index-d9wbF00e.js";
import { T as Theme, m as motion, S as ShoeType } from "./backend.d-DyHI867q.js";
import { u as useAddToCart, M as Minus, P as Plus } from "./use-cart-5PBRUeZM.js";
import { a as useProduct } from "./use-products-Do7ezqcp.js";
import { C as CircleX } from "./circle-x-D5C1PLcY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode);
const themeConfig = {
  [Theme.GothGhoul]: {
    accentText: "text-[oklch(0.75_0.18_290)]",
    badgeClass: "bg-[oklch(0.22_0.12_290)] text-[oklch(0.82_0.14_290)] border-[oklch(0.35_0.15_290)]",
    borderAccent: "border-[oklch(0.32_0.14_290)]",
    label: "Goth/Ghoul",
    heroBg: "from-[oklch(0.14_0.02_250)] to-[oklch(0.2_0.08_290)]",
    sizeHover: "hover:bg-[oklch(0.22_0.12_290)] hover:text-[oklch(0.82_0.14_290)] hover:border-[oklch(0.4_0.18_290)]",
    sizeSelected: "bg-[oklch(0.22_0.12_290)] text-[oklch(0.82_0.14_290)] border-[oklch(0.4_0.18_290)]"
  },
  [Theme.Cutesy]: {
    accentText: "text-[oklch(0.52_0.2_350)]",
    badgeClass: "bg-[oklch(0.94_0.08_350)] text-[oklch(0.5_0.2_350)] border-[oklch(0.78_0.15_350)]",
    borderAccent: "border-[oklch(0.78_0.15_350)]",
    label: "Cutesy",
    heroBg: "from-[oklch(0.97_0.03_30)] to-[oklch(0.94_0.06_350)]",
    sizeHover: "hover:bg-[oklch(0.94_0.08_350)] hover:text-[oklch(0.5_0.2_350)] hover:border-[oklch(0.78_0.15_350)]",
    sizeSelected: "bg-[oklch(0.94_0.08_350)] text-[oklch(0.5_0.2_350)] border-[oklch(0.78_0.15_350)]"
  }
};
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36 mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-square rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20 rounded-lg" }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-24 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-4/5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-28" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-lg" }, i)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" })
      ] })
    ] })
  ] }) });
}
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4",
      "data-ocid": "product.error_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-16 h-16 text-muted-foreground opacity-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground", children: "Product not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "This shoe may have walked away. Browse our collections to find something you love." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "product.back_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back to collections"
        ] }) })
      ]
    }
  ) });
}
function ProductPage() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = BigInt(id);
  const { data: product, isLoading } = useProduct(productId);
  const addToCart = useAddToCart();
  const [selectedSize, setSelectedSize] = reactExports.useState(null);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [primaryImageIdx, setPrimaryImageIdx] = reactExports.useState(0);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {});
  if (!product) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  const cfg = themeConfig[product.theme];
  const priceDisplay = `$${(Number(product.price) / 100).toFixed(2)}`;
  const images = product.imageUrls.length > 0 ? product.imageUrls : ["/assets/images/placeholder.svg"];
  const primaryImage = images[primaryImageIdx] ?? images[0];
  const canAddToCart = product.inStock && selectedSize !== null;
  const backLabel = product.theme === Theme.GothGhoul ? "Goth/Ghoul" : "Cutesy";
  const handleAddToCart = async () => {
    if (!canAddToCart || selectedSize === null) return;
    try {
      await addToCart.mutateAsync({
        productId: product.id,
        size: selectedSize,
        quantity: BigInt(quantity)
      });
      ue.success("Added to cart!", {
        description: `${product.name} — Size ${selectedSize.toString()}`,
        duration: 4e3
      });
    } catch {
      ue.error("Failed to add to cart", {
        description: "Please try again.",
        duration: 4e3
      });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-full h-1.5 bg-gradient-to-r ${cfg.heroBg}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/",
          search: {
            theme: product.theme === Theme.GothGhoul ? "goth" : "cutesy"
          },
          className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-8 group",
          "data-ocid": "product.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" }),
            "Back to ",
            backLabel,
            " collection"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "space-y-4",
            initial: { opacity: 0, x: -24 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `relative w-full aspect-square rounded-2xl overflow-hidden bg-muted border-2 ${cfg.borderAccent} shadow-elevated`,
                  "data-ocid": "product.primary_image",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: primaryImage,
                        alt: product.name,
                        className: "w-full h-full object-cover object-center transition-smooth",
                        onError: (e) => {
                          e.target.src = "/assets/images/placeholder.svg";
                        }
                      }
                    ),
                    !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 flex items-center justify-center backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-semibold text-foreground/60 rotate-[-12deg] select-none", children: "Out of Stock" }) })
                  ]
                }
              ),
              images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex gap-3 overflow-x-auto pb-1",
                  "data-ocid": "product.image_thumbnails",
                  children: images.map((url, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPrimaryImageIdx(idx),
                      className: `flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-smooth ${idx === primaryImageIdx ? cfg.borderAccent : "border-border hover:border-muted-foreground"}`,
                      "data-ocid": `product.thumbnail.${idx + 1}`,
                      "aria-label": `View image ${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: url,
                          alt: `${product.name} view ${idx + 1}`,
                          className: "w-full h-full object-cover object-center",
                          onError: (e) => {
                            e.target.src = "/assets/images/placeholder.svg";
                          }
                        }
                      )
                    },
                    `img-${url}`
                  ))
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "space-y-7",
            initial: { opacity: 0, x: 24 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.08 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", "data-ocid": "product.badges", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${cfg.badgeClass}`,
                    "data-ocid": "product.theme_badge",
                    children: cfg.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs font-medium",
                    "data-ocid": "product.shoe_type_badge",
                    children: product.shoeType === ShoeType.Heel ? "Heel" : "Flat"
                  }
                ),
                product.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[oklch(0.92_0.1_145)] text-[oklch(0.38_0.15_145)]",
                    "data-ocid": "product.stock_badge",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
                      "In Stock"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground",
                    "data-ocid": "product.stock_badge",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
                      "Out of Stock"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "font-display text-4xl lg:text-5xl font-semibold text-foreground leading-tight",
                    "data-ocid": "product.name",
                    children: product.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `font-display text-3xl font-semibold ${cfg.accentText}`,
                    "data-ocid": "product.price",
                    children: priceDisplay
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-muted-foreground leading-relaxed",
                  "data-ocid": "product.description",
                  children: product.description
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "product.size_selector", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Select Size (EU)" }),
                  selectedSize !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-sm font-medium ${cfg.accentText}`, children: [
                    "EU ",
                    selectedSize.toString(),
                    " selected"
                  ] })
                ] }),
                product.availableSizes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic", children: "No sizes available" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: [...product.availableSizes].sort((a, b) => Number(a) - Number(b)).map((size) => {
                  const isSelected = selectedSize === size;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedSize(isSelected ? null : size),
                      disabled: !product.inStock,
                      className: `w-12 h-12 rounded-lg border text-sm font-medium transition-smooth disabled:opacity-40 disabled:cursor-not-allowed ${isSelected ? cfg.sizeSelected : `border-border text-foreground bg-card ${cfg.sizeHover}`}`,
                      "data-ocid": `product.size_button.${size.toString()}`,
                      "aria-pressed": isSelected,
                      "aria-label": `Size EU ${size.toString()}`,
                      children: size.toString()
                    },
                    size.toString()
                  );
                }) }),
                !selectedSize && product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-muted-foreground",
                    "data-ocid": "product.size_required_hint",
                    children: "Please select a size to continue"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "product.quantity_selector", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Quantity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                      disabled: quantity <= 1,
                      className: "w-9 h-9 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed",
                      "aria-label": "Decrease quantity",
                      "data-ocid": "product.quantity_decrease",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-10 text-center font-medium tabular-nums text-foreground",
                      "data-ocid": "product.quantity_value",
                      children: quantity
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQuantity((q) => Math.min(10, q + 1)),
                      disabled: quantity >= 10,
                      className: "w-9 h-9 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed",
                      "aria-label": "Increase quantity",
                      "data-ocid": "product.quantity_increase",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    className: "w-full h-14 text-base font-semibold gap-3 rounded-xl transition-smooth",
                    disabled: !canAddToCart || addToCart.isPending,
                    onClick: handleAddToCart,
                    "data-ocid": "product.add_to_cart_button",
                    children: addToCart.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" }),
                      "Adding…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-5 h-5" }),
                      !product.inStock ? "Out of Stock" : !selectedSize ? "Select a Size" : "Add to Cart"
                    ] })
                  }
                ),
                !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm text-center text-muted-foreground",
                    "data-ocid": "product.out_of_stock_message",
                    children: "This style is currently sold out. Check back soon!"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 border-t border-border space-y-3 text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Product ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs opacity-60", children: [
                    "#",
                    product.id.toString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Style" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: product.shoeType === ShoeType.Heel ? "Heels" : "Flats" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Collection" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-medium ${cfg.accentText}`, children: cfg.label })
                ] })
              ] })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  ProductPage as default
};
