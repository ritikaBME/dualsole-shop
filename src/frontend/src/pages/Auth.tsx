import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, LogIn, Skull, Stars } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/use-auth";
import {
  useCallerUserProfile,
  useSaveCallerUserProfile,
} from "../hooks/use-products";

type Tab = "signin" | "register";

export default function AuthPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("signin");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);

  const { data: profile, isFetched } = useCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();

  // Redirect if already authenticated AND profile exists
  useEffect(() => {
    if (isAuthenticated && isFetched && profile) {
      navigate({ to: "/", search: {} });
    }
  }, [isAuthenticated, isFetched, profile, navigate]);

  const handleRegister = async (e: React.FormEvent) => {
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
        registeredAt: BigInt(Date.now()) * BigInt(1_000_000),
      });
      toast.success("Welcome to SoleScape!");
      navigate({ to: "/", search: {} });
    } catch {
      toast.error("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Goth/Ghoul Side */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center px-8 py-16 overflow-hidden"
        style={{ background: "oklch(0.14 0.05 280)" }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-10"
          style={{ background: "oklch(0.5 0.22 290)" }}
        />
        <div
          className="absolute bottom-10 right-5 w-48 h-48 rounded-full opacity-5"
          style={{ background: "oklch(0.7 0.15 320)" }}
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-xs">
          <Skull
            className="h-10 w-10 opacity-70"
            style={{ color: "oklch(0.75 0.12 290)" }}
          />
          <div>
            <p
              className="text-xs font-medium tracking-widest uppercase mb-2"
              style={{ color: "oklch(0.55 0.08 290)" }}
            >
              Collection
            </p>
            <h2
              className="font-display text-3xl font-semibold leading-tight"
              style={{ color: "oklch(0.92 0.02 290)" }}
            >
              Goth
              <br />
              Ghoul
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "oklch(0.6 0.05 290)" }}
            >
              Embrace the darkness. Platform heels, combat boots, and
              chrome-finished flats for the bold soul.
            </p>
          </div>
        </div>
      </div>

      {/* Center Card */}
      <div className="flex-shrink-0 w-full md:w-[420px] flex flex-col items-center justify-center bg-card border-x border-border px-8 py-12">
        {/* Logo */}
        <div className="mb-8 text-center">
          <span className="font-display text-3xl font-semibold text-foreground">
            Sole<span className="text-primary">Scape</span>
          </span>
          <p className="mt-1 text-sm text-muted-foreground">
            Your dual-personality shoe destination
          </p>
        </div>

        {/* Tab Toggle */}
        <div
          className="flex w-full rounded-lg border border-border bg-muted/40 p-1 mb-8"
          data-ocid="auth.tab_toggle"
        >
          <button
            type="button"
            onClick={() => setTab("signin")}
            data-ocid="auth.signin_tab"
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${
              tab === "signin"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setTab("register")}
            data-ocid="auth.register_tab"
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${
              tab === "register"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Register
          </button>
        </div>

        {tab === "signin" ? (
          <div className="w-full flex flex-col items-center gap-6">
            <div className="text-center space-y-2">
              <h1
                className="font-display text-2xl font-semibold text-foreground"
                data-ocid="auth.heading"
              >
                Welcome back
              </h1>
              <p className="text-sm text-muted-foreground">
                Sign in securely with Internet Identity — no passwords required.
              </p>
            </div>

            <Button
              size="lg"
              onClick={login}
              disabled={isInitializing || isLoggingIn}
              className="w-full gap-2"
              data-ocid="auth.login_button"
            >
              {isLoggingIn || isInitializing ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <LogIn className="h-5 w-5" />
              )}
              {isInitializing
                ? "Loading..."
                : isLoggingIn
                  ? "Opening sign-in..."
                  : "Sign in with Internet Identity"}
            </Button>

            <p className="text-xs text-muted-foreground text-center max-w-xs">
              Internet Identity is a secure, privacy-preserving authentication
              system built on the Internet Computer.
            </p>

            <p className="text-sm text-muted-foreground">
              New here?{" "}
              <button
                type="button"
                onClick={() => setTab("register")}
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-smooth"
                data-ocid="auth.go_to_register"
              >
                Create an account
              </button>
            </p>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-6">
            <div className="text-center space-y-2">
              <h1
                className="font-display text-2xl font-semibold text-foreground"
                data-ocid="auth.register_heading"
              >
                Create your account
              </h1>
              <p className="text-sm text-muted-foreground">
                First, authenticate with Internet Identity. Then set up your
                profile.
              </p>
            </div>

            {!isAuthenticated ? (
              <div className="flex flex-col items-center gap-4">
                <Button
                  size="lg"
                  onClick={login}
                  disabled={isInitializing || isLoggingIn}
                  className="w-full gap-2"
                  data-ocid="auth.register_login_button"
                >
                  {isLoggingIn || isInitializing ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <LogIn className="h-5 w-5" />
                  )}
                  {isInitializing
                    ? "Loading..."
                    : isLoggingIn
                      ? "Opening sign-in..."
                      : "Continue with Internet Identity"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Step 1 of 2 — Authenticate securely
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="flex flex-col gap-5">
                <p className="text-xs text-center text-primary font-medium">
                  ✓ Authenticated — complete your profile below
                </p>
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display name</Label>
                  <Input
                    id="displayName"
                    placeholder="e.g. Luna Darkheart"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    disabled={saving}
                    required
                    data-ocid="auth.display_name_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={saving}
                    required
                    data-ocid="auth.email_input"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={saving}
                  className="w-full gap-2"
                  data-ocid="auth.register_submit_button"
                >
                  {saving && <Loader2 className="h-5 w-5 animate-spin" />}
                  {saving ? "Saving..." : "Create Account"}
                </Button>
              </form>
            )}

            <p className="text-sm text-muted-foreground text-center">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setTab("signin")}
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-smooth"
                data-ocid="auth.go_to_signin"
              >
                Sign in
              </button>
            </p>
          </div>
        )}
      </div>

      {/* Cutesy Side */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center px-8 py-16 overflow-hidden"
        style={{ background: "oklch(0.97 0.04 10)" }}
      >
        <div
          className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full opacity-20"
          style={{ background: "oklch(0.85 0.18 350)" }}
        />
        <div
          className="absolute top-10 left-8 w-32 h-32 rounded-full opacity-10"
          style={{ background: "oklch(0.9 0.12 30)" }}
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-xs">
          <Stars
            className="h-10 w-10"
            style={{ color: "oklch(0.75 0.2 350)" }}
          />
          <div>
            <p
              className="text-xs font-medium tracking-widest uppercase mb-2"
              style={{ color: "oklch(0.7 0.1 10)" }}
            >
              Collection
            </p>
            <h2
              className="font-display text-3xl font-semibold leading-tight"
              style={{ color: "oklch(0.25 0.05 350)" }}
            >
              Cutesy
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "oklch(0.5 0.06 10)" }}
            >
              Step into sweetness. Pastel flats, cloud-soft sneakers, and
              bow-adorned heels for the dreamer in you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
