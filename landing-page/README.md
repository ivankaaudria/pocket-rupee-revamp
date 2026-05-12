# PocketRupee — Landing Page

Production website for PocketRupee, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui.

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
| Package Manager | pnpm |

---

## Folder Structure

```
landing-page/
├── src/
│   ├── app/              # App Router pages & layouts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── ui/           # shadcn/ui base components
│   └── lib/
│       └── utils.ts      # cn() helper
├── public/               # Static assets
├── components.json       # shadcn/ui config
├── next.config.ts
├── tailwind.config (via CSS @import)
└── tsconfig.json
```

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

## Design Reference

Visual designs live in `../hifi-mockup/`. Open any `.html` file in a browser to preview. All components in this app should match those designs in layout, color, and typography.
