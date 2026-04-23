import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { XCircle } from "lucide-react";
import { Layout } from "../components/layout/Layout";

export default function CheckoutPage() {
  return (
    <Layout>
      <div className="container max-w-2xl mx-auto px-4 py-20">
        <div
          className="flex flex-col items-center text-center gap-8"
          data-ocid="checkout.cancelled_panel"
        >
          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
            <XCircle className="h-10 w-10 text-muted-foreground" />
          </div>

          {/* Message */}
          <div className="space-y-3">
            <h1
              className="font-display text-3xl font-semibold text-foreground"
              data-ocid="checkout.heading"
            >
              Payment cancelled
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              No worries — your items are still in your cart. You can return and
              complete your purchase whenever you're ready.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xs">
            <Button
              size="lg"
              asChild
              className="w-full"
              data-ocid="checkout.return_to_cart_button"
            >
              <Link to="/cart">Return to Cart</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full"
              data-ocid="checkout.continue_shopping_button"
            >
              <Link to="/" search={{}}>
                Continue Shopping
              </Link>
            </Button>
          </div>

          {/* Dual-theme accent row */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-xs text-muted-foreground px-3 py-1.5 rounded-full border border-border">
              Goth/Ghoul
            </span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="text-xs text-muted-foreground px-3 py-1.5 rounded-full border border-border">
              Cutesy
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Your collection is waiting for you.
          </p>
        </div>
      </div>
    </Layout>
  );
}
