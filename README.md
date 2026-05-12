# PocketRupee

Digital lending application (DLA) by **Phrenological Info Audit and App Solution Private Limited**, operating as the DLA of **Allen Housing & Finance Limited** (RBI-registered NBFC).

Short-term personal loans — ₹1,000 to ₹25,000 — with tenures from 15 to 180 days, disbursed through a guided in-app flow.

---

## Repository Structure

```
pocket-rupee/
├── hifi-mockup/      # Approved hi-fi design (vanilla HTML/CSS/JS) — visual reference
├── landing-page/     # Production website (Next.js 16, TypeScript, Tailwind v4, shadcn/ui)
├── old-design/       # Legacy design archive
├── CLAUDE.md         # AI assistant context & project guide
└── README.md
```

---

## Quick Start

```bash
cd landing-page
pnpm install
pnpm dev              # http://localhost:3000
```

---

## Design Reference

The `hifi-mockup/` folder is the approved visual design — open any `.html` file directly in a browser. Use it as the source of truth when building React components in `landing-page/`.

**Color palette:** Royal Navy (`#0C1F3F`) + Amber (`#F59E0B`)

---

## Tech Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Icons | lucide-react |
| Package Manager | pnpm |
