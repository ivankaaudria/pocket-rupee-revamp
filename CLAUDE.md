# PocketRupee — Project Overview
PocketRupee is a digital lending application (DLA) owned by **Phrenological Info Audit and App Solution Private Limited**, operating as the DLA of **Allen Housing & Finance Limited (NBFC)**, registered with the RBI.
The app provides short-term personal loans (₹1,000–₹25,000, 15–180 day tenures) to underserved borrowers via a clean, guided mobile flow.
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
├── old-design/           # Legacy design reference
├── landing-page/         # Next.js app (production website)
    ├── src/app/
    ├── src/components/
    │   └── ui/           # shadcn/ui base components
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
## Design Reference
The `hifi-mockup/` folder contains the approved hi-fi design in vanilla HTML. Use it as the visual reference when building React components. Key design decisions:
- Royal Navy + Amber palette (see above)
- `Plus Jakarta Sans` for headings, system-ui for body
- Cards use `border-radius: 16px`, `box-shadow` for elevation
- Staggered fade-in animations via IntersectionObserver
- Mobile-first, responsive at 640px / 900px / 1024px breakpoints
