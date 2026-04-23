# Design Brief

**Aesthetic**: Triple-theme e-commerce with bold visual separation. Goth/Ghoul (dark, theatrical, edge) | Cutesy (warm pastels, playful, whimsical) | Y2K Space (retro-futuristic, neon, arcade optimism). Premium modern tech grounded in intentional mood differentiation.

## Tone & Purpose

Shoe shop serving three distinct customer personas simultaneously. Goth collection appeals to dramatic, edgy aesthetic seekers; Cutesy appeals to playful, soft-luxury customers; Y2K Space appeals to nostalgic, optimistic tech enthusiasts. Each deserves equal visual authority and navigation clarity. No blending — separation builds brand identity for each.

## Color Palette

| Name | Light (L C H) | Dark (L C H) | Usage |
|------|---|---|---|
| Background | 0.98 0.01 250 | 0.12 0.01 250 | Page base, neutral zones |
| Foreground | 0.12 0.02 250 | 0.92 0.02 250 | Body text, UI labels |
| Card | 0.99 0 0 | 0.16 0.02 250 | Product cards, modals |
| Primary | 0.85 0.18 350 | 0.8 0.12 250 | Cutesy blush (light) / Goth silver (dark) |
| Secondary | 0.92 0.15 20 | 0.25 0.18 320 | Warm peach (light) / Deep purple (dark) |
| Accent | 0.8 0.12 250 | 0.88 0.15 20 | Goth chrome (light) / Cutesy coral (dark) |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Delete, remove, cancel actions |
| Border | 0.88 0.02 250 | 0.22 0.02 250 | Card dividers, input borders |
| Y2K Cyan | 0.72 0.22 200 | 0.82 0.24 200 | Neon accent, Y2K highlights |
| Y2K Magenta | 0.65 0.25 320 | 0.75 0.27 320 | Y2K secondary accent, energy |
| Y2K Lime | 0.75 0.22 150 | 0.85 0.24 150 | Y2K tertiary accent, vibrancy |
| Y2K Background | 0.15 0.02 280 | 0.08 0.01 280 | Y2K section base, deep space |

## Typography

| Tier | Font | Size | Weight | Usage |
|------|------|------|--------|-------|
| Display | Fraunces | 2.5rem–3rem | 600–700 | Section headers (Goth, Cutesy), hero titles |
| Body | DM Sans | 1rem | 400–500 | Product descriptions, UI copy |
| Mono | JetBrains Mono | 0.875rem | 400 | Price displays, order numbers |

## Shape Language

- **Radius**: 0.5rem (8px) — balanced between sharp (Goth) and soft (Cutesy)
- **Goth cards**: solid dark backgrounds, chrome accent borders, sharp shadows (shadow-goth)
- **Cutesy cards**: pastels, rounded playful, light shadows (shadow-playful)
- **Shared UI**: buttons, inputs, modals use consistent radius for familiarity

## Structural Zones

| Zone | Treatment | Contrast |
|------|-----------|----------|
| Header | bg-background, border-b border-border, foreground text | Minimal, light elevation |
| Goth section | bg-secondary (deep purple), text foreground, shadow-goth | High contrast, theatrical |
| Cutesy section | bg-secondary (warm peach), text foreground, shadow-playful | Medium contrast, warm |
| Y2K Space section | bg-y2k-bg (deep space blue), neon card accents (cyan/magenta), shadow-y2k | High contrast, retro-futuristic |
| Product grid | bg-card, rounded, shadow-elevated | Clean, modular |
| Cart/Checkout | bg-background with card zones, minimal decoration | Neutral, task-focused |
| Footer | bg-muted/20, border-t border-border, foreground text | Subtle anchor |

## Component Patterns

- **Theme badge**: Small pill, opposite primary color (blush on Goth, silver on Cutesy, cyan/magenta on Y2K)
- **Product cards**: Image > Name > Type badge (Heel/Flat) > Price > Add to cart
- **Y2K cards**: Border or shadow accent with neon cyan/magenta highlights, pulse animation on hover
- **Buttons**: CTA primary color, size variants (sm, md, lg), no shadow on base state
- **Inputs**: border-input, focus ring-primary, smooth transition
- **Modals**: card bg, shadow-elevated, header with close button

## Motion & Interaction

- Default transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1) (transition-smooth)
- Hover states: opacity shift + subtle scale (1.02) on interactive elements
- Y2K hover: pulse-y2k animation (3s cycle) + cyan/magenta glow (shadow-y2k)
- No autoplay animations — opt-in micro-interactions only

## Differentiation

Three aesthetic personalities coexist without compromising navigation. Goth (theatrical darkness), Cutesy (warm pastels), Y2K Space (neon retro-futurism) each occupy distinct visual zones. Product browsing, cart, and checkout remain unified UI; only collection display trifurcates. Hover/focus states consistent across all three to maintain predictability.

## Constraints

- No gradients except subtle overlay on hero section images
- Shadows vary by mood (goth > elevated > playful hierarchy)
- Text always meets WCAG AA+ contrast thresholds (L diff ≥ 0.7)
- Mobile-first: single-column layout below md, two-column above
