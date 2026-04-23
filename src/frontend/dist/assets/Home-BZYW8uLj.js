import { j as jsxRuntimeExports, u as useNavigate, a as useSearch, r as reactExports } from "./index-BRrnniG1.js";
import { B as Badge, L as Layout } from "./Layout-CjadhSZp.js";
import { c as cn, B as Button } from "./log-in-BZI4AmZk.js";
import { T as Theme$1, S as ShoeType, m as motion } from "./backend.d-DyHI867q.js";
import { S as Skeleton } from "./skeleton-qddkm_O7.js";
import { C as CircleCheck } from "./circle-check-DEgN0Bt-.js";
import { C as CircleX } from "./circle-x-D5C1PLcY.js";
import { u as useProductsByTheme } from "./use-products-Do7ezqcp.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
const Theme = {
  ...Theme$1,
  Y2KSpace: "Y2KSpace"
};
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
const Y2K_PLACEHOLDER = "/assets/generated/y2k-hero.dim_1200x480.jpg";
const GOTH_PLACEHOLDER = "/assets/generated/goth-hero.dim_1200x480.jpg";
const CUTESY_PLACEHOLDER = "/assets/generated/cutesy-hero.dim_1200x480.jpg";
function getPlaceholder(product) {
  if (product.theme === Theme.Y2KSpace) return Y2K_PLACEHOLDER;
  if (product.theme === Theme.GothGhoul) return GOTH_PLACEHOLDER;
  return CUTESY_PLACEHOLDER;
}
function getCardClassName(isGoth, isY2K) {
  if (isY2K)
    return "group cursor-pointer overflow-hidden border transition-smooth";
  if (isGoth)
    return "group cursor-pointer overflow-hidden border transition-smooth bg-[oklch(0.14_0.03_290)] border-[oklch(0.28_0.08_290)] hover:border-[oklch(0.5_0.18_290)] hover:shadow-goth";
  return "group cursor-pointer overflow-hidden border transition-smooth bg-[oklch(0.99_0.01_20)] border-[oklch(0.9_0.05_20)] hover:border-[oklch(0.75_0.18_350)] hover:shadow-playful";
}
function ProductCard({ product, index }) {
  const navigate = useNavigate();
  const themeStr = product.theme;
  const isGoth = themeStr === Theme.GothGhoul;
  const isY2K = themeStr === Theme.Y2KSpace;
  const imageSrc = product.imageUrls.length > 0 ? product.imageUrls[0] : getPlaceholder(product);
  const y2kCardStyle = isY2K ? {
    background: "oklch(0.13 0.03 280)",
    borderColor: "oklch(0.72 0.22 200 / 0.3)"
  } : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: getCardClassName(isGoth, isY2K),
      style: y2kCardStyle,
      onClick: () => navigate({ to: "/product/$id", params: { id: product.id.toString() } }),
      "data-ocid": `product.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden aspect-[4/3]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imageSrc,
              alt: product.name,
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2", children: isY2K ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm",
              style: {
                background: "oklch(0.72 0.22 200 / 0.2)",
                color: "oklch(0.82 0.24 200)",
                border: "1px solid oklch(0.72 0.22 200 / 0.5)"
              },
              children: "✦ Y2K Space"
            }
          ) : isGoth ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[oklch(0.22_0.12_290/0.9)] text-[oklch(0.82_0.14_290)] border border-[oklch(0.42_0.18_290/0.6)] backdrop-blur-sm", children: "Goth/Ghoul" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[oklch(0.97_0.05_350/0.9)] text-[oklch(0.48_0.22_350)] border border-[oklch(0.85_0.15_350/0.6)] backdrop-blur-sm", children: "Cutesy" }) }),
          !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs font-semibold", children: "Out of Stock" }) }),
          isY2K && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none",
              style: { boxShadow: "inset 0 0 20px oklch(0.72 0.22 200 / 0.2)" }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "font-display font-semibold text-base leading-tight line-clamp-2 min-w-0 flex-1",
                style: isY2K ? { color: "oklch(0.9 0.04 200)" } : isGoth ? { color: "oklch(0.9 0.04 290)" } : void 0,
                children: product.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-bold font-mono shrink-0",
                style: isY2K ? { color: "oklch(0.72 0.22 200)" } : isGoth ? { color: "oklch(0.78 0.14 290)" } : { color: "oklch(0.5 0.22 350)" },
                children: formatPrice(product.price)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] uppercase tracking-wider font-semibold",
                style: isY2K ? {
                  background: "oklch(0.72 0.22 200 / 0.15)",
                  color: "oklch(0.72 0.22 200)",
                  borderColor: "oklch(0.72 0.22 200 / 0.35)"
                } : isGoth ? {
                  background: "oklch(0.2 0.06 290)",
                  color: "oklch(0.7 0.1 290)",
                  borderColor: "oklch(0.3 0.1 290)"
                } : {
                  background: "oklch(0.94 0.06 20)",
                  color: "oklch(0.5 0.15 20)",
                  borderColor: "oklch(0.86 0.1 20)"
                },
                "data-ocid": `product.type_badge.${index}`,
                children: product.shoeType === ShoeType.Heel ? "👠 Heel" : "🥿 Flat"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex items-center gap-1 text-[11px]",
                "data-ocid": `product.stock_indicator.${index}`,
                children: product.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-[oklch(0.55_0.15_145)] shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "In stock" })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5 text-destructive shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Sold out" })
                ] })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function ProductCardSkeleton({
  isGoth = false,
  variant
}) {
  const resolvedVariant = variant ?? (isGoth ? "goth" : "cutesy");
  const containerStyle = resolvedVariant === "y2k" ? {
    background: "oklch(0.13 0.03 280)",
    border: "1px solid oklch(0.72 0.22 200 / 0.2)"
  } : void 0;
  const containerClass = resolvedVariant === "y2k" ? "rounded-lg overflow-hidden" : resolvedVariant === "goth" ? "rounded-lg overflow-hidden border bg-[oklch(0.14_0.03_290)] border-[oklch(0.28_0.08_290)]" : "rounded-lg overflow-hidden border bg-[oklch(0.99_0.01_20)] border-[oklch(0.9_0.05_20)]";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: containerClass, style: containerStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[4/3]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-14" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" })
      ] })
    ] })
  ] });
}
function filterProducts(products, filter) {
  if (filter === "heels")
    return products.filter((p) => p.shoeType === ShoeType.Heel);
  if (filter === "flats")
    return products.filter((p) => p.shoeType === ShoeType.Flat);
  return products;
}
const FILTER_TABS = [
  { label: "All", value: "all" },
  { label: "Heels", value: "heels" },
  { label: "Flats", value: "flats" }
];
function GothSection() {
  const { data: products = [], isLoading } = useProductsByTheme(
    Theme.GothGhoul
  );
  const [filter, setFilter] = reactExports.useState("all");
  const filtered = filterProducts(products, filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-16 bg-[oklch(0.1_0.02_285)]",
      "data-ocid": "goth.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative rounded-2xl overflow-hidden mb-10 shadow-goth",
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/goth-hero.dim_1200x480.jpg",
                  alt: "Goth/Ghoul Collection",
                  className: "w-full h-64 md:h-80 object-cover object-center"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0.04_285/0.88)] via-[oklch(0.1_0.04_285/0.6)] to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col justify-center px-8 md:px-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "w-fit mb-3 bg-[oklch(0.28_0.15_290/0.8)] text-[oklch(0.85_0.14_290)] border-[oklch(0.45_0.2_290/0.5)] text-xs uppercase tracking-widest backdrop-blur-sm",
                    variant: "outline",
                    children: "☽ Dark Collection"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl md:text-5xl font-black text-[oklch(0.94_0.03_290)] tracking-tight leading-none mb-2", children: [
                  "GOTH",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.65_0.2_290)]", children: "/GHOUL" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[oklch(0.7_0.06_290)] text-sm md:text-base max-w-xs mt-2", children: "Embrace the darkness. Bold styles forged in shadow." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 mb-6",
            "data-ocid": "goth.filter.tab",
            children: [
              FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFilter(tab.value),
                  className: [
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth",
                    filter === tab.value ? "bg-[oklch(0.38_0.18_290)] text-[oklch(0.92_0.04_290)] shadow-sm" : "text-[oklch(0.58_0.08_290)] hover:text-[oklch(0.82_0.1_290)] hover:bg-[oklch(0.18_0.06_290)]"
                  ].join(" "),
                  "data-ocid": `goth.filter.${tab.value}`,
                  children: tab.label
                },
                tab.value
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-[oklch(0.5_0.06_290)]", children: isLoading ? "Loading..." : `${filtered.length} styles` })
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: Array.from({ length: 8 }, (_, i) => `goth-skel-${i}`).map(
          (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, { variant: "goth" }, key)
        ) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "flex flex-col items-center justify-center py-20 text-center",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            "data-ocid": "goth.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "🕸️" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-[oklch(0.75_0.1_290)] mb-2", children: products.length === 0 ? "The darkness is still stirring…" : "No styles match this filter" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[oklch(0.55_0.06_290)] text-sm", children: products.length === 0 ? "Check back soon for new arrivals." : "Try a different filter to see more." }),
              products.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "mt-4 border-[oklch(0.35_0.14_290)] text-[oklch(0.75_0.1_290)]",
                  onClick: () => setFilter("all"),
                  "data-ocid": "goth.filter.reset_button",
                  children: "Show all styles"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.4, delay: i * 0.07 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
          },
          product.id.toString()
        )) })
      ] })
    }
  );
}
function CutesySection() {
  const { data: products = [], isLoading } = useProductsByTheme(
    Theme.Cutesy
  );
  const [filter, setFilter] = reactExports.useState("all");
  const filtered = filterProducts(products, filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-16 bg-[oklch(0.98_0.02_20)]",
      "data-ocid": "cutesy.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative rounded-2xl overflow-hidden mb-10 shadow-playful",
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/cutesy-hero.dim_1200x480.jpg",
                  alt: "Cutesy Collection",
                  className: "w-full h-64 md:h-80 object-cover object-center"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[oklch(0.95_0.04_20/0.82)] via-[oklch(0.96_0.04_20/0.55)] to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col justify-center px-8 md:px-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "w-fit mb-3 bg-[oklch(0.96_0.06_350/0.8)] text-[oklch(0.48_0.22_350)] border-[oklch(0.82_0.15_350/0.5)] text-xs uppercase tracking-widest backdrop-blur-sm",
                    variant: "outline",
                    children: "🌸 Sweet Collection"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl font-black text-[oklch(0.28_0.04_20)] tracking-tight leading-none mb-2", children: "CUTESY" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[oklch(0.5_0.1_20)] text-sm md:text-base max-w-xs mt-2", children: "Step into sweetness. Playful styles made for dreamers." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 mb-6",
            "data-ocid": "cutesy.filter.tab",
            children: [
              FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFilter(tab.value),
                  className: [
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth",
                    filter === tab.value ? "bg-[oklch(0.85_0.18_350)] text-[oklch(0.99_0_0)] shadow-sm" : "text-[oklch(0.55_0.1_20)] hover:text-[oklch(0.42_0.15_350)] hover:bg-[oklch(0.94_0.06_350)]"
                  ].join(" "),
                  "data-ocid": `cutesy.filter.${tab.value}`,
                  children: tab.label
                },
                tab.value
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-[oklch(0.6_0.06_20)]", children: isLoading ? "Loading..." : `${filtered.length} styles` })
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: Array.from({ length: 8 }, (_, i) => `cutesy-skel-${i}`).map(
          (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, { variant: "cutesy" }, key)
        ) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "flex flex-col items-center justify-center py-20 text-center",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            "data-ocid": "cutesy.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "🎀" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-[oklch(0.5_0.18_350)] mb-2", children: products.length === 0 ? "Sweet styles are on their way!" : "No styles match this filter" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[oklch(0.6_0.08_20)] text-sm", children: products.length === 0 ? "Check back soon for adorable new arrivals." : "Try a different filter to see more." }),
              products.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "mt-4 border-[oklch(0.82_0.15_350)] text-[oklch(0.5_0.18_350)]",
                  onClick: () => setFilter("all"),
                  "data-ocid": "cutesy.filter.reset_button",
                  children: "Show all styles"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.4, delay: i * 0.07 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
          },
          product.id.toString()
        )) })
      ] })
    }
  );
}
function Y2KSpaceSection() {
  const { data: products = [], isLoading } = useProductsByTheme(
    Theme.Y2KSpace
  );
  const [filter, setFilter] = reactExports.useState("all");
  const filtered = filterProducts(products, filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-16",
      style: { background: "oklch(0.10 0.02 280)" },
      "data-ocid": "y2k.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-x-0 h-1 bg-gradient-to-r from-[oklch(0.72_0.22_200/0)] via-[oklch(0.72_0.22_200/0.7)] to-[oklch(0.65_0.25_320/0)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative rounded-2xl overflow-hidden mb-10 shadow-y2k",
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            style: {
              border: "1px solid oklch(0.72 0.22 200 / 0.4)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/y2k-hero.dim_1200x480.jpg",
                  alt: "Y2K Space Collection",
                  className: "w-full h-64 md:h-80 object-cover object-center"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0",
                  style: {
                    background: "linear-gradient(to right, oklch(0.08 0.02 280 / 0.92) 0%, oklch(0.1 0.02 280 / 0.55) 55%, transparent 100%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 opacity-10",
                  style: {
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.72 0.22 200 / 0.15) 2px, oklch(0.72 0.22 200 / 0.15) 4px)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col justify-center px-8 md:px-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "w-fit mb-3 text-xs uppercase tracking-widest backdrop-blur-sm border",
                    style: {
                      background: "oklch(0.72 0.22 200 / 0.15)",
                      color: "oklch(0.82 0.24 200)",
                      borderColor: "oklch(0.72 0.22 200 / 0.5)"
                    },
                    variant: "outline",
                    children: "✦ NEW 2000s Collection"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "font-display text-4xl md:text-5xl font-black tracking-tight leading-none mb-2",
                    style: { color: "oklch(0.95 0.03 200)" },
                    children: [
                      "Y2K ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.72 0.22 200)" }, children: "SPACE" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm md:text-base max-w-xs mt-2",
                    style: { color: "oklch(0.72 0.14 200)" },
                    children: "Retro-futuristic kicks. Neon orbits, chrome soles, electric dimensions."
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 mb-6",
            "data-ocid": "y2k.filter.tab",
            children: [
              FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFilter(tab.value),
                  className: "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth",
                  style: filter === tab.value ? {
                    background: "oklch(0.72 0.22 200 / 0.25)",
                    color: "oklch(0.82 0.24 200)",
                    border: "1px solid oklch(0.72 0.22 200 / 0.5)",
                    boxShadow: "0 0 8px oklch(0.72 0.22 200 / 0.3)"
                  } : {
                    color: "oklch(0.6 0.1 200)",
                    border: "1px solid transparent"
                  },
                  "data-ocid": `y2k.filter.${tab.value}`,
                  children: tab.label
                },
                tab.value
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "ml-auto text-xs",
                  style: { color: "oklch(0.5 0.08 200)" },
                  children: isLoading ? "Loading..." : `${filtered.length} styles`
                }
              )
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: Array.from({ length: 8 }, (_, i) => `y2k-skel-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, { variant: "y2k" }, key)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "flex flex-col items-center justify-center py-20 text-center",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            "data-ocid": "y2k.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "🚀" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "font-display text-xl font-semibold mb-2",
                  style: { color: "oklch(0.72 0.22 200)" },
                  children: products.length === 0 ? "Launching new dimensions soon…" : "No styles match this filter"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(0.55 0.08 200)" }, children: products.length === 0 ? "The Y2K Space collection is incoming." : "Try a different filter to see more." }),
              products.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "mt-4",
                  style: {
                    borderColor: "oklch(0.72 0.22 200 / 0.5)",
                    color: "oklch(0.72 0.22 200)"
                  },
                  onClick: () => setFilter("all"),
                  "data-ocid": "y2k.filter.reset_button",
                  children: "Show all styles"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.4, delay: i * 0.07 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
          },
          product.id.toString()
        )) })
      ] })
    }
  );
}
function HeroSection({ onScrollTo }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: -16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-7xl font-black tracking-tight text-foreground mb-4", children: [
          "Sole",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Scape" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg md:text-xl max-w-md mx-auto mb-8", children: "Three worlds. One obsession. Shoes that speak your soul." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              className: "gap-2 bg-[oklch(0.28_0.15_285)] text-[oklch(0.88_0.06_285)] border border-[oklch(0.42_0.2_285)] hover:bg-[oklch(0.35_0.18_285)] transition-smooth shadow-goth",
              onClick: () => onScrollTo("goth-section"),
              "data-ocid": "hero.goth_cta",
              children: "☽ Shop Goth/Ghoul"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              variant: "outline",
              className: "gap-2 border-[oklch(0.82_0.15_350)] text-[oklch(0.5_0.2_350)] hover:bg-[oklch(0.96_0.06_350)] transition-smooth",
              onClick: () => onScrollTo("cutesy-section"),
              "data-ocid": "hero.cutesy_cta",
              children: "🌸 Shop Cutesy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              className: "gap-2 transition-smooth pulse-y2k",
              style: {
                background: "oklch(0.72 0.22 200 / 0.18)",
                color: "oklch(0.82 0.24 200)",
                border: "1px solid oklch(0.72 0.22 200 / 0.55)",
                boxShadow: "0 0 18px oklch(0.72 0.22 200 / 0.22)"
              },
              onClick: () => onScrollTo("y2k-section"),
              "data-ocid": "hero.y2k_cta",
              children: "✦ Shop Y2K Space"
            }
          )
        ] })
      ]
    }
  ) }) });
}
function HomePage() {
  useSearch({ from: "/" });
  useNavigate();
  function handleScrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, { onScrollTo: handleScrollTo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "goth-section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GothSection, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "cutesy-section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CutesySection, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "y2k-section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Y2KSpaceSection, {}) })
  ] });
}
export {
  HomePage as default
};
