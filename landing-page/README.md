# PocketRupee — Landing Page

Production website for PocketRupee, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui.

---

## Prerequisites

| | |
|---|---|
| Node.js | ≥ 25.8.1 |
| pnpm | ≥ 11.1.2 |

Install pnpm: `npm install -g pnpm@latest`

---

## Getting Started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # Production build
pnpm lint       # ESLint check
```

---

## Stack

| | |
|---|---|
| Framework | Next.js 16 — App Router |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (base-ui) |
| Icons | lucide-react |
| Package Manager | pnpm 11 |

---

## Folder Structure

```
landing-page/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout — metadataBase, global fonts
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css
│   │   ├── robots.ts           # Serves /robots.txt
│   │   ├── sitemap.ts          # Serves /sitemap.xml
│   │   └── <route>/
│   │       ├── page.tsx        # Page component
│   │       └── constants.ts(x) # Page-level data constants
│   ├── components/
│   │   ├── home/
│   │   │   ├── constants.tsx   # Data constants for all home sections
│   │   │   └── *.tsx           # Hero, Stats, Why, Products, Steps sections
│   │   ├── shared/             # Navbar, Footer, PageHero, etc.
│   │   └── ui/                 # shadcn/ui base components
│   └── lib/
│       ├── constants.ts        # Global constants (emails, company info, URLs)
│       └── utils.ts            # cn() helper
├── public/                     # Static assets
├── components.json             # shadcn/ui config
├── next.config.ts
└── tsconfig.json
```

---

## Code Conventions

### Constants
- Data constants belong in a co-located `constants.ts` or `constants.tsx` — never inline in page/component files.
- Use `constants.tsx` when data contains JSX (e.g. rich text or React elements); `constants.ts` otherwise.
- All exported constants use `SCREAMING_SNAKE_CASE` with descriptive names (e.g. `GRIEVANCE_TIERS`, not `TIERS`).
- App-wide constants (emails, company info, URLs) live in `src/lib/constants.ts`.

---

## Adding shadcn Components

```bash
pnpm dlx shadcn@latest add <component>
# e.g.
pnpm dlx shadcn@latest add card dialog table badge
```

---

## Color Palette

| Token | Hex |
|---|---|
| Primary (Navy) | `#0C1F3F` |
| Primary Light | `#163561` |
| Secondary | `#1A5EC4` |
| Secondary Light | `#4B8ED8` |
| Accent (Amber) | `#F59E0B` |
| Accent Hover | `#D97706` |

---

## SEO

All SEO is handled natively by Next.js — no external packages needed.

| File | Serves | Notes |
|---|---|---|
| `src/app/robots.ts` | `/robots.txt` | Allows all crawlers, points to sitemap |
| `src/app/sitemap.ts` | `/sitemap.xml` | 9 routes, priorities from 1.0 (home) to 0.4 (legal pages) |
| `layout.tsx` | — | `metadataBase: https://pocketrupee.in` |
| `<route>/page.tsx` | — | Every page exports `title` + `description` in metadata |

---

## Security

HTTP security headers applied globally to all routes via `next.config.ts`:

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

---

## Cookie Consent

Consent is stored in `document.cookie` (SameSite=Strict; Secure; 1-year expiry) — not localStorage.

| Export | Location | Purpose |
|---|---|---|
| `CookieBanner` | `components/shared/cookie-banner.tsx` | Modal with **Accept All** / **Essential Only** |
| `CookiePrefsButton` | same file | Re-opens the modal; rendered in the footer |
| `getConsentLevel()` | same file | Returns `"all" \| "essential" \| null` |
| `hasAnalyticsConsent()` | same file | `true` only when user chose Accept All |

Users can change their choice at any time via the **Cookie Preferences** link in the footer.

---

## Design Reference

Visual designs live in `../hifi-mockup/`. Open any `.html` file in a browser to preview. All components in this app should match those designs in layout, color, and typography.
