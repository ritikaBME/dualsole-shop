import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  Minus,
  Plus,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ShoeType, Theme } from "../backend.d";
import { Layout } from "../components/layout/Layout";
import { useAddToCart } from "../hooks/use-cart";
import { useProduct } from "../hooks/use-products";

const themeConfig = {
  [Theme.GothGhoul]: {
    accentText: "text-[oklch(0.75_0.18_290)]",
    badgeClass:
      "bg-[oklch(0.22_0.12_290)] text-[oklch(0.82_0.14_290)] border-[oklch(0.35_0.15_290)]",
    borderAccent: "border-[oklch(0.32_0.14_290)]",
    label: "Goth/Ghoul",
    heroBg: "from-[oklch(0.14_0.02_250)] to-[oklch(0.2_0.08_290)]",
    sizeHover:
      "hover:bg-[oklch(0.22_0.12_290)] hover:text-[oklch(0.82_0.14_290)] hover:border-[oklch(0.4_0.18_290)]",
    sizeSelected:
      "bg-[oklch(0.22_0.12_290)] text-[oklch(0.82_0.14_290)] border-[oklch(0.4_0.18_290)]",
  },
  [Theme.Cutesy]: {
    accentText: "text-[oklch(0.52_0.2_350)]",
    badgeClass:
      "bg-[oklch(0.94_0.08_350)] text-[oklch(0.5_0.2_350)] border-[oklch(0.78_0.15_350)]",
    borderAccent: "border-[oklch(0.78_0.15_350)]",
    label: "Cutesy",
    heroBg: "from-[oklch(0.97_0.03_30)] to-[oklch(0.94_0.06_350)]",
    sizeHover:
      "hover:bg-[oklch(0.94_0.08_350)] hover:text-[oklch(0.5_0.2_350)] hover:border-[oklch(0.78_0.15_350)]",
    sizeSelected:
      "bg-[oklch(0.94_0.08_350)] text-[oklch(0.5_0.2_350)] border-[oklch(0.78_0.15_350)]",
  },
};

function ProductSkeleton() {
  return (
    <Layout>
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <Skeleton className="h-5 w-36 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <Skeleton className="w-full aspect-square rounded-2xl" />
            <div className="flex gap-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="w-20 h-20 rounded-lg" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-12 w-4/5" />
              <Skeleton className="h-9 w-28" />
            </div>
            <Skeleton className="h-20 w-full" />
            <div className="space-y-3">
              <Skeleton className="h-5 w-32" />
              <div className="flex gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="w-12 h-12 rounded-lg" />
                ))}
              </div>
            </div>
            <Skeleton className="h-14 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function NotFound() {
  return (
    <Layout>
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4"
        data-ocid="product.error_state"
      >
        <XCircle className="w-16 h-16 text-muted-foreground opacity-40" />
        <div className="text-center space-y-2">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Product not found
          </h2>
          <p className="text-muted-foreground max-w-sm">
            This shoe may have walked away. Browse our collections to find
            something you love.
          </p>
        </div>
        <Link to="/" data-ocid="product.back_link">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to collections
          </Button>
        </Link>
      </div>
    </Layout>
  );
}

export default function ProductPage() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = BigInt(id);

  const { data: product, isLoading } = useProduct(productId);
  const addToCart = useAddToCart();

  const [selectedSize, setSelectedSize] = useState<bigint | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [primaryImageIdx, setPrimaryImageIdx] = useState(0);

  if (isLoading) return <ProductSkeleton />;
  if (!product) return <NotFound />;

  const cfg = themeConfig[product.theme];
  const priceDisplay = `$${(Number(product.price) / 100).toFixed(2)}`;
  const images =
    product.imageUrls.length > 0
      ? product.imageUrls
      : ["/assets/images/placeholder.svg"];
  const primaryImage = images[primaryImageIdx] ?? images[0];
  const canAddToCart = product.inStock && selectedSize !== null;
  const backLabel = product.theme === Theme.GothGhoul ? "Goth/Ghoul" : "Cutesy";

  const handleAddToCart = async () => {
    if (!canAddToCart || selectedSize === null) return;
    try {
      await addToCart.mutateAsync({
        productId: product.id,
        size: selectedSize,
        quantity: BigInt(quantity),
      });
      toast.success("Added to cart!", {
        description: `${product.name} — Size ${selectedSize.toString()}`,
        duration: 4000,
      });
    } catch {
      toast.error("Failed to add to cart", {
        description: "Please try again.",
        duration: 4000,
      });
    }
  };

  return (
    <Layout>
      {/* Theme accent stripe */}
      <div className={`w-full h-1.5 bg-gradient-to-r ${cfg.heroBg}`} />

      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Back link */}
        <Link
          to="/"
          search={{
            theme: product.theme === Theme.GothGhoul ? "goth" : "cutesy",
          }}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-8 group"
          data-ocid="product.back_link"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" />
          Back to {backLabel} collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Image gallery */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              className={`relative w-full aspect-square rounded-2xl overflow-hidden bg-muted border-2 ${cfg.borderAccent} shadow-elevated`}
              data-ocid="product.primary_image"
            >
              <img
                src={primaryImage}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-smooth"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                }}
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-background/60 flex items-center justify-center backdrop-blur-sm">
                  <span className="font-display text-2xl font-semibold text-foreground/60 rotate-[-12deg] select-none">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div
                className="flex gap-3 overflow-x-auto pb-1"
                data-ocid="product.image_thumbnails"
              >
                {images.map((url, idx) => (
                  <button
                    type="button"
                    key={`img-${url}`}
                    onClick={() => setPrimaryImageIdx(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-smooth ${
                      idx === primaryImageIdx
                        ? cfg.borderAccent
                        : "border-border hover:border-muted-foreground"
                    }`}
                    data-ocid={`product.thumbnail.${idx + 1}`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img
                      src={url}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "/assets/images/placeholder.svg";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product info */}
          <motion.div
            className="space-y-7"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.08 }}
          >
            {/* Badges */}
            <div className="flex flex-wrap gap-2" data-ocid="product.badges">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${cfg.badgeClass}`}
                data-ocid="product.theme_badge"
              >
                {cfg.label}
              </span>
              <Badge
                variant="outline"
                className="text-xs font-medium"
                data-ocid="product.shoe_type_badge"
              >
                {product.shoeType === ShoeType.Heel ? "Heel" : "Flat"}
              </Badge>
              {product.inStock ? (
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[oklch(0.92_0.1_145)] text-[oklch(0.38_0.15_145)]"
                  data-ocid="product.stock_badge"
                >
                  <CheckCircle className="w-3 h-3" />
                  In Stock
                </span>
              ) : (
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                  data-ocid="product.stock_badge"
                >
                  <XCircle className="w-3 h-3" />
                  Out of Stock
                </span>
              )}
            </div>

            {/* Name + Price */}
            <div className="space-y-2">
              <h1
                className="font-display text-4xl lg:text-5xl font-semibold text-foreground leading-tight"
                data-ocid="product.name"
              >
                {product.name}
              </h1>
              <p
                className={`font-display text-3xl font-semibold ${cfg.accentText}`}
                data-ocid="product.price"
              >
                {priceDisplay}
              </p>
            </div>

            {/* Description */}
            <p
              className="text-muted-foreground leading-relaxed"
              data-ocid="product.description"
            >
              {product.description}
            </p>

            {/* Size selector */}
            <div className="space-y-3" data-ocid="product.size_selector">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Select Size (EU)
                </span>
                {selectedSize !== null && (
                  <span className={`text-sm font-medium ${cfg.accentText}`}>
                    EU {selectedSize.toString()} selected
                  </span>
                )}
              </div>

              {product.availableSizes.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">
                  No sizes available
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {[...product.availableSizes]
                    .sort((a, b) => Number(a) - Number(b))
                    .map((size) => {
                      const isSelected = selectedSize === size;
                      return (
                        <button
                          type="button"
                          key={size.toString()}
                          onClick={() =>
                            setSelectedSize(isSelected ? null : size)
                          }
                          disabled={!product.inStock}
                          className={`w-12 h-12 rounded-lg border text-sm font-medium transition-smooth disabled:opacity-40 disabled:cursor-not-allowed ${
                            isSelected
                              ? cfg.sizeSelected
                              : `border-border text-foreground bg-card ${cfg.sizeHover}`
                          }`}
                          data-ocid={`product.size_button.${size.toString()}`}
                          aria-pressed={isSelected}
                          aria-label={`Size EU ${size.toString()}`}
                        >
                          {size.toString()}
                        </button>
                      );
                    })}
                </div>
              )}

              {!selectedSize && product.inStock && (
                <p
                  className="text-xs text-muted-foreground"
                  data-ocid="product.size_required_hint"
                >
                  Please select a size to continue
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="space-y-2" data-ocid="product.quantity_selector">
              <span className="text-sm font-medium text-foreground">
                Quantity
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-9 h-9 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Decrease quantity"
                  data-ocid="product.quantity_decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span
                  className="w-10 text-center font-medium tabular-nums text-foreground"
                  data-ocid="product.quantity_value"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  disabled={quantity >= 10}
                  className="w-9 h-9 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Increase quantity"
                  data-ocid="product.quantity_increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart CTA */}
            <div className="pt-2 space-y-3">
              <Button
                size="lg"
                className="w-full h-14 text-base font-semibold gap-3 rounded-xl transition-smooth"
                disabled={!canAddToCart || addToCart.isPending}
                onClick={handleAddToCart}
                data-ocid="product.add_to_cart_button"
              >
                {addToCart.isPending ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    Adding…
                  </span>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    {!product.inStock
                      ? "Out of Stock"
                      : !selectedSize
                        ? "Select a Size"
                        : "Add to Cart"}
                  </>
                )}
              </Button>

              {!product.inStock && (
                <p
                  className="text-sm text-center text-muted-foreground"
                  data-ocid="product.out_of_stock_message"
                >
                  This style is currently sold out. Check back soon!
                </p>
              )}
            </div>

            {/* Meta details */}
            <div className="pt-2 border-t border-border space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>Product ID</span>
                <span className="font-mono text-xs opacity-60">
                  #{product.id.toString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Style</span>
                <span className="text-foreground">
                  {product.shoeType === ShoeType.Heel ? "Heels" : "Flats"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Collection</span>
                <span className={`font-medium ${cfg.accentText}`}>
                  {cfg.label}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
