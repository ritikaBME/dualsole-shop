import { e as useAuth, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BRrnniG1.js";
import { a as createLucideIcon, B as Button, L as LoaderCircle, b as LogIn } from "./log-in-BZI4AmZk.js";
import { L as Label, I as Input } from "./label-8DtyJXf6.js";
import { u as ue } from "./index-d9wbF00e.js";
import { h as useCallerUserProfile, i as useSaveCallerUserProfile } from "./use-products-Do7ezqcp.js";
import "./index-kbQjYnP0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12.5 17-.5-1-.5 1h1z", key: "3me087" }],
  [
    "path",
    {
      d: "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",
      key: "1o5pge"
    }
  ],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }]
];
const Skull = createLucideIcon("skull", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
function AuthPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = reactExports.useState("signin");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const { data: profile, isFetched } = useCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  reactExports.useEffect(() => {
    if (isAuthenticated && isFetched && profile) {
      navigate({ to: "/", search: {} });
    }
  }, [isAuthenticated, isFetched, profile, navigate]);
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!displayName.trim() || !email.trim()) {
      ue.error("Please fill in all fields.");
      return;
    }
    setSaving(true);
    try {
      await saveProfile.mutateAsync({
        displayName: displayName.trim(),
        email: email.trim(),
        registeredAt: BigInt(Date.now()) * BigInt(1e6)
      });
      ue.success("Welcome to SoleScape!");
      navigate({ to: "/", search: {} });
    } catch {
      ue.error("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col md:flex-row overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative flex-1 flex flex-col items-center justify-center px-8 py-16 overflow-hidden",
        style: { background: "oklch(0.14 0.05 280)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-10",
              style: { background: "oklch(0.5 0.22 290)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-10 right-5 w-48 h-48 rounded-full opacity-5",
              style: { background: "oklch(0.7 0.15 320)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center gap-6 max-w-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Skull,
              {
                className: "h-10 w-10 opacity-70",
                style: { color: "oklch(0.75 0.12 290)" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs font-medium tracking-widest uppercase mb-2",
                  style: { color: "oklch(0.55 0.08 290)" },
                  children: "Collection"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h2",
                {
                  className: "font-display text-3xl font-semibold leading-tight",
                  style: { color: "oklch(0.92 0.02 290)" },
                  children: [
                    "Goth",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Ghoul"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "mt-3 text-sm leading-relaxed",
                  style: { color: "oklch(0.6 0.05 290)" },
                  children: "Embrace the darkness. Platform heels, combat boots, and chrome-finished flats for the bold soul."
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 w-full md:w-[420px] flex flex-col items-center justify-center bg-card border-x border-border px-8 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-3xl font-semibold text-foreground", children: [
          "Sole",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Scape" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Your dual-personality shoe destination" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex w-full rounded-lg border border-border bg-muted/40 p-1 mb-8",
          "data-ocid": "auth.tab_toggle",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setTab("signin"),
                "data-ocid": "auth.signin_tab",
                className: `flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${tab === "signin" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                children: "Sign In"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setTab("register"),
                "data-ocid": "auth.register_tab",
                className: `flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${tab === "register" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                children: "Register"
              }
            )
          ]
        }
      ),
      tab === "signin" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex flex-col items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl font-semibold text-foreground",
              "data-ocid": "auth.heading",
              children: "Welcome back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sign in securely with Internet Identity — no passwords required." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "lg",
            onClick: login,
            disabled: isInitializing || isLoggingIn,
            className: "w-full gap-2",
            "data-ocid": "auth.login_button",
            children: [
              isLoggingIn || isInitializing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-5 w-5" }),
              isInitializing ? "Loading..." : isLoggingIn ? "Opening sign-in..." : "Sign in with Internet Identity"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center max-w-xs", children: "Internet Identity is a secure, privacy-preserving authentication system built on the Internet Computer." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "New here?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setTab("register"),
              className: "text-primary underline underline-offset-2 hover:opacity-80 transition-smooth",
              "data-ocid": "auth.go_to_register",
              children: "Create an account"
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl font-semibold text-foreground",
              "data-ocid": "auth.register_heading",
              children: "Create your account"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "First, authenticate with Internet Identity. Then set up your profile." })
        ] }),
        !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              onClick: login,
              disabled: isInitializing || isLoggingIn,
              className: "w-full gap-2",
              "data-ocid": "auth.register_login_button",
              children: [
                isLoggingIn || isInitializing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-5 w-5" }),
                isInitializing ? "Loading..." : isLoggingIn ? "Opening sign-in..." : "Continue with Internet Identity"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Step 1 of 2 — Authenticate securely" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRegister, className: "flex flex-col gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-primary font-medium", children: "✓ Authenticated — complete your profile below" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "displayName", children: "Display name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "displayName",
                placeholder: "e.g. Luna Darkheart",
                value: displayName,
                onChange: (e) => setDisplayName(e.target.value),
                disabled: saving,
                required: true,
                "data-ocid": "auth.display_name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "email",
                type: "email",
                placeholder: "you@example.com",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                disabled: saving,
                required: true,
                "data-ocid": "auth.email_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              size: "lg",
              disabled: saving,
              className: "w-full gap-2",
              "data-ocid": "auth.register_submit_button",
              children: [
                saving && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin" }),
                saving ? "Saving..." : "Create Account"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground text-center", children: [
          "Already have an account?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setTab("signin"),
              className: "text-primary underline underline-offset-2 hover:opacity-80 transition-smooth",
              "data-ocid": "auth.go_to_signin",
              children: "Sign in"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative flex-1 flex flex-col items-center justify-center px-8 py-16 overflow-hidden",
        style: { background: "oklch(0.97 0.04 10)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -bottom-16 -right-16 w-64 h-64 rounded-full opacity-20",
              style: { background: "oklch(0.85 0.18 350)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-10 left-8 w-32 h-32 rounded-full opacity-10",
              style: { background: "oklch(0.9 0.12 30)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center gap-6 max-w-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Sparkles,
              {
                className: "h-10 w-10",
                style: { color: "oklch(0.75 0.2 350)" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs font-medium tracking-widest uppercase mb-2",
                  style: { color: "oklch(0.7 0.1 10)" },
                  children: "Collection"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "font-display text-3xl font-semibold leading-tight",
                  style: { color: "oklch(0.25 0.05 350)" },
                  children: "Cutesy"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "mt-3 text-sm leading-relaxed",
                  style: { color: "oklch(0.5 0.06 10)" },
                  children: "Step into sweetness. Pastel flats, cloud-soft sneakers, and bow-adorned heels for the dreamer in you."
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  AuthPage as default
};
