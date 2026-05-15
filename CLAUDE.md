# PocketRupee — Project Overview
PocketRupee is a digital lending application (DLA) owned by **Phrenological Info Audit and App Solution Private Limited**, operating as the DLA of **Allen Housing & Finance Limited (NBFC)**, registered with the RBI.
The app provides short-term personal loans (₹3,000–₹1,20,000, 15–180 day tenures) to underserved borrowers via a clean, guided mobile flow.
---
## Repository Structure
```
pocket-rupee/
├── hifi-mockup/          # Vanilla HTML/CSS/JS hi-fi design mockups (reference only)
│   ├── index.html
│   ├── about.html
│   ├── products.html
│   ├── contact.html
│   ├── partner.html
│   ├── tnc.html
│   ├── privacy-policy.html
│   ├── compliance.html
│   ├── how-to-apply.html
│   └── assets/
│       ├── css/shared.css
│       ├── js/shared.js
│       └── img/
├── legacy/                   # Legacy design reference
├── landing-page/             # Next.js app (production website)
    ├── src/app/
    │   ├── layout.tsx        # Root layout — metadataBase, global fonts
    │   ├── page.tsx          # Home page
    │   ├── robots.ts         # /robots.txt (native Next.js)
    │   ├── sitemap.ts        # /sitemap.xml (native Next.js)
    │   └── <route>/
    │       ├── page.tsx      # Page component (imports from constants)
    │       └── constants.ts(x) # Page-level data constants (SCREAMING_SNAKE_CASE)
    ├── src/components/
    │   ├── home/
    │   │   ├── constants.tsx # Shared data constants for all home sections
    │   │   └── *.tsx         # Home section components
    │   ├── shared/           # Reusable layout components (Navbar, Footer, etc.)
    │   └── ui/               # shadcn/ui base components
    ├── src/lib/
    │   └── constants.ts      # Global app-wide constants (emails, company info, URLs)
    ├── public/
    └── README.md
```
---
## Tech Stack
| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (base-ui) |
| Icons | lucide-react |
| Package Manager | pnpm |
---
## Color Palette — Royal Navy + Amber
```
Primary:          #0C1F3F
Primary-light:    #163561
Secondary:        #1A5EC4
Secondary-light:  #4B8ED8
Accent (Amber):   #F59E0B
Accent-hover:     #D97706
```
---
## Commands
```bash
cd landing-page && pnpm dev   # Start dev server (localhost:3000)
cd landing-page && pnpm build
cd landing-page && pnpm lint
```
## Adding shadcn Components
```bash
cd landing-page && pnpm dlx shadcn@latest add <component>
# e.g. pnpm dlx shadcn@latest add card dialog table
```
---
## Code Conventions
### Constants
- All data constants (arrays, objects, style strings) must live in a co-located `constants.ts` or `constants.tsx` file, never inline in the component or page file.
- Use `constants.tsx` when the data contains JSX (e.g. SVG icon elements); otherwise use `constants.ts`.
- Name all exported constants in `SCREAMING_SNAKE_CASE` with descriptive names (e.g. `GRIEVANCE_TIERS`, not `TIERS`).
- Global app-wide constants (company info, emails, URLs) belong in `src/lib/constants.ts`.

### SEO
- `src/app/robots.ts` — crawling rules, auto-served at `/robots.txt`.
- `src/app/sitemap.ts` — all public routes with priority and changeFrequency, auto-served at `/sitemap.xml`.
- Every page must have both `title` and `description` in its `metadata` export.
- `metadataBase` is set in `layout.tsx` to `https://pocketrupee.in`.
---
## Design Reference
The `hifi-mockup/` folder contains the approved hi-fi design in vanilla HTML. Use it as the visual reference when building React components. Key design decisions:
- Royal Navy + Amber palette (see above)
- `Plus Jakarta Sans` for headings, system-ui for body
- Cards use `border-radius: 16px`, `box-shadow` for elevation
- Staggered fade-in animations via IntersectionObserver
- Mobile-first, responsive at 640px / 900px / 1024px breakpoints
