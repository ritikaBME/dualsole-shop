import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { ShoeType } from "../backend.d";
import { ProductCard, ProductCardSkeleton } from "../components/ProductCard";
import { Layout } from "../components/layout/Layout";
import { useProductsByTheme } from "../hooks/use-products";
import { Theme } from "../types";
import type { Product } from "../types";

type ShoeFilter = "all" | "heels" | "flats";

function filterProducts(products: Product[], filter: ShoeFilter): Product[] {
  if (filter === "heels")
    return products.filter((p) => p.shoeType === ShoeType.Heel);
  if (filter === "flats")
    return products.filter((p) => p.shoeType === ShoeType.Flat);
  return products;
}

const FILTER_TABS: { label: string; value: ShoeFilter }[] = [
  { label: "All", value: "all" },
  { label: "Heels", value: "heels" },
  { label: "Flats", value: "flats" },
];

// ─── Goth Section ────────────────────────────────────────────────────────────
function GothSection() {
  const { data: products = [], isLoading } = useProductsByTheme(
    Theme.GothGhoul as Parameters<typeof useProductsByTheme>[0],
  );
  const [filter, setFilter] = useState<ShoeFilter>("all");
  const filtered = filterProducts(products, filter);

  return (
    <section
      className="py-16 bg-[oklch(0.1_0.02_285)]"
      data-ocid="goth.section"
    >
      <div className="container max-w-7xl mx-auto px-4">
        {/* Section hero banner */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-10 shadow-goth"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/assets/generated/goth-hero.dim_1200x480.jpg"
            alt="Goth/Ghoul Collection"
            className="w-full h-64 md:h-80 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0.04_285/0.88)] via-[oklch(0.1_0.04_285/0.6)] to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12">
            <Badge
              className="w-fit mb-3 bg-[oklch(0.28_0.15_290/0.8)] text-[oklch(0.85_0.14_290)] border-[oklch(0.45_0.2_290/0.5)] text-xs uppercase tracking-widest backdrop-blur-sm"
              variant="outline"
            >
              ☽ Dark Collection
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-black text-[oklch(0.94_0.03_290)] tracking-tight leading-none mb-2">
              GOTH
              <span className="text-[oklch(0.65_0.2_290)]">/GHOUL</span>
            </h2>
            <p className="text-[oklch(0.7_0.06_290)] text-sm md:text-base max-w-xs mt-2">
              Embrace the darkness. Bold styles forged in shadow.
            </p>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-2 mb-6"
          data-ocid="goth.filter.tab"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={[
                "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth",
                filter === tab.value
                  ? "bg-[oklch(0.38_0.18_290)] text-[oklch(0.92_0.04_290)] shadow-sm"
                  : "text-[oklch(0.58_0.08_290)] hover:text-[oklch(0.82_0.1_290)] hover:bg-[oklch(0.18_0.06_290)]",
              ].join(" ")}
              data-ocid={`goth.filter.${tab.value}`}
            >
              {tab.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-[oklch(0.5_0.06_290)]">
            {isLoading ? "Loading..." : `${filtered.length} styles`}
          </span>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }, (_, i) => `goth-skel-${i}`).map(
              (key) => (
                <ProductCardSkeleton key={key} variant="goth" />
              ),
            )}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center py-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="goth.empty_state"
          >
            <span className="text-5xl mb-4">🕸️</span>
            <h3 className="font-display text-xl font-semibold text-[oklch(0.75_0.1_290)] mb-2">
              {products.length === 0
                ? "The darkness is still stirring…"
                : "No styles match this filter"}
            </h3>
            <p className="text-[oklch(0.55_0.06_290)] text-sm">
              {products.length === 0
                ? "Check back soon for new arrivals."
                : "Try a different filter to see more."}
            </p>
            {products.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4 border-[oklch(0.35_0.14_290)] text-[oklch(0.75_0.1_290)]"
                onClick={() => setFilter("all")}
                data-ocid="goth.filter.reset_button"
              >
                Show all styles
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Cutesy Section ───────────────────────────────────────────────────────────
function CutesySection() {
  const { data: products = [], isLoading } = useProductsByTheme(
    Theme.Cutesy as Parameters<typeof useProductsByTheme>[0],
  );
  const [filter, setFilter] = useState<ShoeFilter>("all");
  const filtered = filterProducts(products, filter);

  return (
    <section
      className="py-16 bg-[oklch(0.98_0.02_20)]"
      data-ocid="cutesy.section"
    >
      <div className="container max-w-7xl mx-auto px-4">
        {/* Section hero banner */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-10 shadow-playful"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/assets/generated/cutesy-hero.dim_1200x480.jpg"
            alt="Cutesy Collection"
            className="w-full h-64 md:h-80 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.95_0.04_20/0.82)] via-[oklch(0.96_0.04_20/0.55)] to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12">
            <Badge
              className="w-fit mb-3 bg-[oklch(0.96_0.06_350/0.8)] text-[oklch(0.48_0.22_350)] border-[oklch(0.82_0.15_350/0.5)] text-xs uppercase tracking-widest backdrop-blur-sm"
              variant="outline"
            >
              🌸 Sweet Collection
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-black text-[oklch(0.28_0.04_20)] tracking-tight leading-none mb-2">
              CUTESY
            </h2>
            <p className="text-[oklch(0.5_0.1_20)] text-sm md:text-base max-w-xs mt-2">
              Step into sweetness. Playful styles made for dreamers.
            </p>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-2 mb-6"
          data-ocid="cutesy.filter.tab"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={[
                "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth",
                filter === tab.value
                  ? "bg-[oklch(0.85_0.18_350)] text-[oklch(0.99_0_0)] shadow-sm"
                  : "text-[oklch(0.55_0.1_20)] hover:text-[oklch(0.42_0.15_350)] hover:bg-[oklch(0.94_0.06_350)]",
              ].join(" ")}
              data-ocid={`cutesy.filter.${tab.value}`}
            >
              {tab.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-[oklch(0.6_0.06_20)]">
            {isLoading ? "Loading..." : `${filtered.length} styles`}
          </span>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }, (_, i) => `cutesy-skel-${i}`).map(
              (key) => (
                <ProductCardSkeleton key={key} variant="cutesy" />
              ),
            )}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center py-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="cutesy.empty_state"
          >
            <span className="text-5xl mb-4">🎀</span>
            <h3 className="font-display text-xl font-semibold text-[oklch(0.5_0.18_350)] mb-2">
              {products.length === 0
                ? "Sweet styles are on their way!"
                : "No styles match this filter"}
            </h3>
            <p className="text-[oklch(0.6_0.08_20)] text-sm">
              {products.length === 0
                ? "Check back soon for adorable new arrivals."
                : "Try a different filter to see more."}
            </p>
            {products.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4 border-[oklch(0.82_0.15_350)] text-[oklch(0.5_0.18_350)]"
                onClick={() => setFilter("all")}
                data-ocid="cutesy.filter.reset_button"
              >
                Show all styles
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Y2K Space Section ────────────────────────────────────────────────────────
function Y2KSpaceSection() {
  const { data: products = [], isLoading } = useProductsByTheme(
    Theme.Y2KSpace as Parameters<typeof useProductsByTheme>[0],
  );
  const [filter, setFilter] = useState<ShoeFilter>("all");
  const filtered = filterProducts(products, filter);

  return (
    <section
      className="py-16"
      style={{ background: "oklch(0.10 0.02 280)" }}
      data-ocid="y2k.section"
    >
      <div className="container max-w-7xl mx-auto px-4">
        {/* Decorative starfield strip */}
        <div className="pointer-events-none absolute inset-x-0 h-1 bg-gradient-to-r from-[oklch(0.72_0.22_200/0)] via-[oklch(0.72_0.22_200/0.7)] to-[oklch(0.65_0.25_320/0)]" />

        {/* Section hero banner */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-10 shadow-y2k"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            border: "1px solid oklch(0.72 0.22 200 / 0.4)",
          }}
        >
          <img
            src="/assets/generated/y2k-hero.dim_1200x480.jpg"
            alt="Y2K Space Collection"
            className="w-full h-64 md:h-80 object-cover object-center"
          />
          {/* Cyan → transparent gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, oklch(0.08 0.02 280 / 0.92) 0%, oklch(0.1 0.02 280 / 0.55) 55%, transparent 100%)",
            }}
          />
          {/* Neon scan-line shimmer */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.72 0.22 200 / 0.15) 2px, oklch(0.72 0.22 200 / 0.15) 4px)",
            }}
          />
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12">
            <Badge
              className="w-fit mb-3 text-xs uppercase tracking-widest backdrop-blur-sm border"
              style={{
                background: "oklch(0.72 0.22 200 / 0.15)",
                color: "oklch(0.82 0.24 200)",
                borderColor: "oklch(0.72 0.22 200 / 0.5)",
              }}
              variant="outline"
            >
              ✦ NEW 2000s Collection
            </Badge>
            <h2
              className="font-display text-4xl md:text-5xl font-black tracking-tight leading-none mb-2"
              style={{ color: "oklch(0.95 0.03 200)" }}
            >
              Y2K <span style={{ color: "oklch(0.72 0.22 200)" }}>SPACE</span>
            </h2>
            <p
              className="text-sm md:text-base max-w-xs mt-2"
              style={{ color: "oklch(0.72 0.14 200)" }}
            >
              Retro-futuristic kicks. Neon orbits, chrome soles, electric
              dimensions.
            </p>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-2 mb-6"
          data-ocid="y2k.filter.tab"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-smooth"
              style={
                filter === tab.value
                  ? {
                      background: "oklch(0.72 0.22 200 / 0.25)",
                      color: "oklch(0.82 0.24 200)",
                      border: "1px solid oklch(0.72 0.22 200 / 0.5)",
                      boxShadow: "0 0 8px oklch(0.72 0.22 200 / 0.3)",
                    }
                  : {
                      color: "oklch(0.6 0.1 200)",
                      border: "1px solid transparent",
                    }
              }
              data-ocid={`y2k.filter.${tab.value}`}
            >
              {tab.label}
            </button>
          ))}
          <span
            className="ml-auto text-xs"
            style={{ color: "oklch(0.5 0.08 200)" }}
          >
            {isLoading ? "Loading..." : `${filtered.length} styles`}
          </span>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }, (_, i) => `y2k-skel-${i}`).map((key) => (
              <ProductCardSkeleton key={key} variant="y2k" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center py-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="y2k.empty_state"
          >
            <span className="text-5xl mb-4">🚀</span>
            <h3
              className="font-display text-xl font-semibold mb-2"
              style={{ color: "oklch(0.72 0.22 200)" }}
            >
              {products.length === 0
                ? "Launching new dimensions soon…"
                : "No styles match this filter"}
            </h3>
            <p className="text-sm" style={{ color: "oklch(0.55 0.08 200)" }}>
              {products.length === 0
                ? "The Y2K Space collection is incoming."
                : "Try a different filter to see more."}
            </p>
            {products.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                style={{
                  borderColor: "oklch(0.72 0.22 200 / 0.5)",
                  color: "oklch(0.72 0.22 200)",
                }}
                onClick={() => setFilter("all")}
                data-ocid="y2k.filter.reset_button"
              >
                Show all styles
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  return (
    <section className="bg-card border-b border-border py-14 md:py-20">
      <div className="container max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-foreground mb-4">
            Sole<span className="text-primary">Scape</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto mb-8">
            Three worlds. One obsession. Shoes that speak your soul.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
            <Button
              size="lg"
              className="gap-2 bg-[oklch(0.28_0.15_285)] text-[oklch(0.88_0.06_285)] border border-[oklch(0.42_0.2_285)] hover:bg-[oklch(0.35_0.18_285)] transition-smooth shadow-goth"
              onClick={() => onScrollTo("goth-section")}
              data-ocid="hero.goth_cta"
            >
              ☽ Shop Goth/Ghoul
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-[oklch(0.82_0.15_350)] text-[oklch(0.5_0.2_350)] hover:bg-[oklch(0.96_0.06_350)] transition-smooth"
              onClick={() => onScrollTo("cutesy-section")}
              data-ocid="hero.cutesy_cta"
            >
              🌸 Shop Cutesy
            </Button>
            <Button
              size="lg"
              className="gap-2 transition-smooth pulse-y2k"
              style={{
                background: "oklch(0.72 0.22 200 / 0.18)",
                color: "oklch(0.82 0.24 200)",
                border: "1px solid oklch(0.72 0.22 200 / 0.55)",
                boxShadow: "0 0 18px oklch(0.72 0.22 200 / 0.22)",
              }}
              onClick={() => onScrollTo("y2k-section")}
              data-ocid="hero.y2k_cta"
            >
              ✦ Shop Y2K Space
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate();

  function handleScrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  void search;
  void navigate;

  return (
    <Layout>
      <HeroSection onScrollTo={handleScrollTo} />
      <div id="goth-section">
        <GothSection />
      </div>
      <div id="cutesy-section">
        <CutesySection />
      </div>
      <div id="y2k-section">
        <Y2KSpaceSection />
      </div>
    </Layout>
  );
}
