import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, XCircle } from "lucide-react";
import { ShoeType } from "../backend.d";
import { Theme } from "../types";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  index: number;
}

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

const Y2K_PLACEHOLDER = "/assets/generated/y2k-hero.dim_1200x480.jpg";
const GOTH_PLACEHOLDER = "/assets/generated/goth-hero.dim_1200x480.jpg";
const CUTESY_PLACEHOLDER = "/assets/generated/cutesy-hero.dim_1200x480.jpg";

function getPlaceholder(product: Product): string {
  if ((product.theme as string) === Theme.Y2KSpace) return Y2K_PLACEHOLDER;
  if ((product.theme as string) === Theme.GothGhoul) return GOTH_PLACEHOLDER;
  return CUTESY_PLACEHOLDER;
}

function getCardClassName(isGoth: boolean, isY2K: boolean): string {
  if (isY2K)
    return "group cursor-pointer overflow-hidden border transition-smooth";
  if (isGoth)
    return "group cursor-pointer overflow-hidden border transition-smooth bg-[oklch(0.14_0.03_290)] border-[oklch(0.28_0.08_290)] hover:border-[oklch(0.5_0.18_290)] hover:shadow-goth";
  return "group cursor-pointer overflow-hidden border transition-smooth bg-[oklch(0.99_0.01_20)] border-[oklch(0.9_0.05_20)] hover:border-[oklch(0.75_0.18_350)] hover:shadow-playful";
}

export function ProductCard({ product, index }: ProductCardProps) {
  const navigate = useNavigate();
  const themeStr = product.theme as string;
  const isGoth = themeStr === Theme.GothGhoul;
  const isY2K = themeStr === Theme.Y2KSpace;

  const imageSrc =
    product.imageUrls.length > 0
      ? product.imageUrls[0]
      : getPlaceholder(product);

  const y2kCardStyle = isY2K
    ? {
        background: "oklch(0.13 0.03 280)",
        borderColor: "oklch(0.72 0.22 200 / 0.3)",
      }
    : undefined;

  return (
    <Card
      className={getCardClassName(isGoth, isY2K)}
      style={y2kCardStyle}
      onClick={() =>
        navigate({ to: "/product/$id", params: { id: product.id.toString() } })
      }
      data-ocid={`product.item.${index}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Theme badge overlay */}
        <div className="absolute top-2 left-2">
          {isY2K ? (
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm"
              style={{
                background: "oklch(0.72 0.22 200 / 0.2)",
                color: "oklch(0.82 0.24 200)",
                border: "1px solid oklch(0.72 0.22 200 / 0.5)",
              }}
            >
              ✦ Y2K Space
            </span>
          ) : isGoth ? (
            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[oklch(0.22_0.12_290/0.9)] text-[oklch(0.82_0.14_290)] border border-[oklch(0.42_0.18_290/0.6)] backdrop-blur-sm">
              Goth/Ghoul
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[oklch(0.97_0.05_350/0.9)] text-[oklch(0.48_0.22_350)] border border-[oklch(0.85_0.15_350/0.6)] backdrop-blur-sm">
              Cutesy
            </span>
          )}
        </div>
        {/* Stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
            <Badge variant="destructive" className="text-xs font-semibold">
              Out of Stock
            </Badge>
          </div>
        )}
        {/* Y2K neon border glow on hover */}
        {isY2K && (
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none"
            style={{ boxShadow: "inset 0 0 20px oklch(0.72 0.22 200 / 0.2)" }}
          />
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-display font-semibold text-base leading-tight line-clamp-2 min-w-0 flex-1"
            style={
              isY2K
                ? { color: "oklch(0.9 0.04 200)" }
                : isGoth
                  ? { color: "oklch(0.9 0.04 290)" }
                  : undefined
            }
          >
            {product.name}
          </h3>
          <span
            className="text-base font-bold font-mono shrink-0"
            style={
              isY2K
                ? { color: "oklch(0.72 0.22 200)" }
                : isGoth
                  ? { color: "oklch(0.78 0.14 290)" }
                  : { color: "oklch(0.5 0.22 350)" }
            }
          >
            {formatPrice(product.price)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          {/* Shoe type badge */}
          <Badge
            variant="secondary"
            className="text-[10px] uppercase tracking-wider font-semibold"
            style={
              isY2K
                ? {
                    background: "oklch(0.72 0.22 200 / 0.15)",
                    color: "oklch(0.72 0.22 200)",
                    borderColor: "oklch(0.72 0.22 200 / 0.35)",
                  }
                : isGoth
                  ? {
                      background: "oklch(0.2 0.06 290)",
                      color: "oklch(0.7 0.1 290)",
                      borderColor: "oklch(0.3 0.1 290)",
                    }
                  : {
                      background: "oklch(0.94 0.06 20)",
                      color: "oklch(0.5 0.15 20)",
                      borderColor: "oklch(0.86 0.1 20)",
                    }
            }
            data-ocid={`product.type_badge.${index}`}
          >
            {product.shoeType === ShoeType.Heel ? "👠 Heel" : "🥿 Flat"}
          </Badge>

          {/* Stock indicator */}
          <div
            className="flex items-center gap-1 text-[11px]"
            data-ocid={`product.stock_indicator.${index}`}
          >
            {product.inStock ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-[oklch(0.55_0.15_145)] shrink-0" />
                <span className="text-muted-foreground">In stock</span>
              </>
            ) : (
              <>
                <XCircle className="h-3.5 w-3.5 text-destructive shrink-0" />
                <span className="text-muted-foreground">Sold out</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

type CardVariant = "goth" | "cutesy" | "y2k";

export function ProductCardSkeleton({
  isGoth = false,
  variant,
}: {
  isGoth?: boolean;
  variant?: CardVariant;
}) {
  const resolvedVariant: CardVariant = variant ?? (isGoth ? "goth" : "cutesy");

  const containerStyle =
    resolvedVariant === "y2k"
      ? {
          background: "oklch(0.13 0.03 280)",
          border: "1px solid oklch(0.72 0.22 200 / 0.2)",
        }
      : undefined;

  const containerClass =
    resolvedVariant === "y2k"
      ? "rounded-lg overflow-hidden"
      : resolvedVariant === "goth"
        ? "rounded-lg overflow-hidden border bg-[oklch(0.14_0.03_290)] border-[oklch(0.28_0.08_290)]"
        : "rounded-lg overflow-hidden border bg-[oklch(0.99_0.01_20)] border-[oklch(0.9_0.05_20)]";

  return (
    <div className={containerClass} style={containerStyle}>
      <Skeleton className="w-full aspect-[4/3]" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between gap-2">
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-4 w-14" />
        </div>
        <div className="flex justify-between gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}
