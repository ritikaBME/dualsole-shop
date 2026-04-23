import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { LogOut, Mail, Package, Pencil, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/layout/Layout";
import { useAuth } from "../hooks/use-auth";
import {
  useCallerUserProfile,
  useOrders,
  useSaveCallerUserProfile,
} from "../hooks/use-products";

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function AccountPage() {
  const { logout } = useAuth();
  const { data: profile, isLoading: profileLoading } = useCallerUserProfile();
  const { data: orders, isLoading: ordersLoading } = useOrders();
  const saveProfile = useSaveCallerUserProfile();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setEmail(profile.email);
    }
  }, [profile]);

  const handleEdit = () => setEditing(true);

  const handleCancel = () => {
    setEditing(false);
    if (profile) {
      setDisplayName(profile.displayName);
      setEmail(profile.email);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || !email.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSaving(true);
    try {
      await saveProfile.mutateAsync({
        displayName: displayName.trim(),
        email: email.trim(),
        registeredAt:
          profile?.registeredAt ?? BigInt(Date.now()) * BigInt(1_000_000),
      });
      toast.success("Profile updated successfully.");
      setEditing(false);
    } catch {
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="container max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-semibold text-foreground">
            My Account
          </h1>
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="gap-2"
            data-ocid="account.logout_button"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile card */}
          <div
            className="md:col-span-2 bg-card border border-border rounded-xl p-6"
            data-ocid="account.profile_panel"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-base font-semibold text-foreground">
                  Profile
                </h2>
              </div>
              {!editing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleEdit}
                  className="gap-2 text-sm"
                  data-ocid="account.edit_button"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
              )}
            </div>

            {profileLoading ? (
              <div className="space-y-4" data-ocid="account.loading_state">
                <Skeleton className="h-10 w-full rounded-lg" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
            ) : editing ? (
              <form onSubmit={handleSave} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display name</Label>
                  <Input
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    disabled={saving}
                    required
                    data-ocid="account.display_name_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={saving}
                    required
                    data-ocid="account.email_input"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="gap-2"
                    data-ocid="account.save_button"
                  >
                    {saving ? "Saving..." : "Save changes"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleCancel}
                    disabled={saving}
                    className="gap-2"
                    data-ocid="account.cancel_button"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </form>
            ) : profile ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40">
                  <User className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Display name
                    </p>
                    <p className="text-sm font-medium text-foreground truncate">
                      {profile.displayName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40">
                  <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Email
                    </p>
                    <p className="text-sm font-medium text-foreground truncate">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40">
                  <Package className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Member since
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {formatDate(profile.registeredAt)}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="flex flex-col items-center gap-3 py-8 text-center"
                data-ocid="account.profile_empty_state"
              >
                <User className="h-10 w-10 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">
                  No profile found. Click Edit to set up your profile.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleEdit}
                  data-ocid="account.setup_profile_button"
                >
                  Set up profile
                </Button>
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className="md:col-span-1 space-y-4">
            <div className="bg-card border border-border rounded-xl p-5 space-y-3">
              <h2 className="text-sm font-semibold text-foreground">
                Quick actions
              </h2>
              <Separator />
              <Button
                variant="ghost"
                asChild
                className="w-full justify-start gap-2 text-sm"
                data-ocid="account.go_to_cart_link"
              >
                <Link to="/cart">
                  <Package className="h-4 w-4" />
                  View Cart
                </Link>
              </Button>
              <Button
                variant="ghost"
                asChild
                className="w-full justify-start gap-2 text-sm"
                data-ocid="account.shop_link"
              >
                <Link to="/" search={{}}>
                  <User className="h-4 w-4" />
                  Browse Collections
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Order history */}
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-5">
            <Package className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground font-display">
              Order History
            </h2>
          </div>

          {ordersLoading ? (
            <div className="space-y-3" data-ocid="account.orders_loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>
          ) : !orders || orders.length === 0 ? (
            <div
              className="flex flex-col items-center gap-4 py-16 text-center bg-card border border-border rounded-xl"
              data-ocid="account.orders_empty_state"
            >
              <Package className="h-12 w-12 text-muted-foreground/40" />
              <div className="space-y-1">
                <p className="font-medium text-foreground text-sm">
                  No orders yet
                </p>
                <p className="text-xs text-muted-foreground">
                  Your completed orders will appear here.
                </p>
              </div>
              <Button
                size="sm"
                asChild
                data-ocid="account.start_shopping_button"
              >
                <Link to="/" search={{}}>
                  Start Shopping
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3" data-ocid="account.orders_list">
              {orders.map((order, index) => (
                <div
                  key={order.id.toString()}
                  className="bg-card border border-border rounded-xl p-4 flex items-start justify-between gap-4"
                  data-ocid={`account.order.${index + 1}`}
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      Order #{order.id.toString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.items.length}{" "}
                      {order.items.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                  <div className="text-right shrink-0 space-y-1.5">
                    <p className="text-sm font-semibold text-foreground">
                      {formatPrice(order.totalAmount)}
                    </p>
                    <Badge
                      variant={
                        order.status.toString() === "Paid"
                          ? "default"
                          : order.status.toString() === "Failed"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {order.status.toString()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
