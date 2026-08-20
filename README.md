# TechStoreOS — Frontend Foundation

A frontend-only foundation for TechStoreOS, a business management platform for phone,
computer, electronics, and gadget shops. Built with Next.js (App Router), TypeScript,
Tailwind CSS v4, and Radix UI primitives (shadcn/ui pattern).

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 — it redirects to `/dashboard`.

## What's included

- Collapsible desktop sidebar + mobile sheet navigation (`src/components/layout`)
- Sticky header with search, notifications, and profile menu
- 11 routes: dashboard, POS, transactions, products, stock, customers, suppliers,
  expenses, reports, staff, settings
- Centralized mock data and TypeScript types (`src/lib/types.ts`, `src/lib/mock-data.ts`)
  — swap these for real API calls later without touching UI components
- Reusable UI kit in `src/components/ui` (button, card, table, dialog, sheet, select, etc.)
  and shared app components in `src/components/shared` (StatCard, StatusBadge, PageHeader,
  SearchInput, EmptyState, ProductCard)
- GH₵ currency formatting and Ghana-context mock data throughout

## Design system

- Colors, radii, and fonts are defined as CSS variables in `src/app/globals.css` and wired
  into Tailwind via `@theme inline`, so re-theming later only touches one file.
- Money, SKUs, IMEI/serial numbers, and timestamps use a tabular monospace font (`.font-data`)
  for a POS/terminal feel; UI labels use a grotesque sans.
- No backend, auth, or payment integrations are implemented — this is UI only, ready to be
  wired to a real API.

## Notes

- Uses system font stacks instead of `next/font/google` because this build environment has
  no outbound access to Google Fonts. Swap in real Inter / JetBrains Mono via `next/font/google`
  or self-hosted files when you have network access — the CSS variable names already match.
