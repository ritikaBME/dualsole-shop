import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, LogIn, LogOut, ShoppingBag, User } from "lucide-react";
import { useAuth } from "../../hooks/use-auth";
import { cartItemCount, useCartStore } from "../../store/cart-store";

export function Header() {
  const { isAuthenticated, isInitializing, isLoggingIn, login, logout } =
    useAuth();
  const cartItems = useCartStore((s) => s.items);
  const count = cartItemCount(cartItems);
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-xs"
      data-ocid="header"
    >
      <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate({ to: "/", search: {} })}
          className="flex items-center gap-2 min-w-0 transition-smooth hover:opacity-80 bg-transparent border-0 cursor-pointer"
          data-ocid="header.home_link"
        >
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Sole<span className="text-primary">Scape</span>
          </span>
        </button>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate({ to: "/", search: {} })}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 bg-transparent border-0 cursor-pointer"
            data-ocid="nav.home_link"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() =>
              navigate({ to: "/", search: { theme: "GothGhoul" } })
            }
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 bg-transparent border-0 cursor-pointer"
            data-ocid="nav.goth_link"
          >
            Goth/Ghoul
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/", search: { theme: "Cutesy" } })}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 bg-transparent border-0 cursor-pointer"
            data-ocid="nav.cutesy_link"
          >
            Cutesy
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/", search: { theme: "Y2KSpace" } })}
            className="text-sm font-semibold transition-colors duration-200 bg-transparent border-0 cursor-pointer"
            style={{ color: "oklch(0.72 0.22 200)" }}
            data-ocid="nav.y2k_link"
          >
            ✦ Y2K Space
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {isAuthenticated && (
            <Link to="/cart" data-ocid="header.cart_button">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && (
                  <Badge
                    className="absolute -top-1.5 -right-1.5 h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full"
                    data-ocid="header.cart_badge"
                  >
                    {count > 99 ? "99+" : count}
                  </Badge>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </Link>
          )}

          {isAuthenticated && (
            <Link to="/account" data-ocid="header.account_link">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">Account</span>
              </Button>
            </Link>
          )}

          {isAuthenticated ? (
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="gap-2"
              data-ocid="header.logout_button"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isInitializing || isLoggingIn}
              className="gap-2"
              data-ocid="header.login_button"
            >
              {isLoggingIn || isInitializing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              <span>{isInitializing ? "Loading..." : "Sign in"}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
