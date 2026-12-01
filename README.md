# Formation Space Ltd — Official Web Platform

**Build • Grow • Transform**

Official website and client application for **Formation Space Ltd** (`https://www.formationspace.com.uk`).

## Contact Information
- **Website:** https://www.formationspace.com.uk
- **Phone / WhatsApp:** 03170062959
- **Email:** formationspaceltd@gmail.com

## Key Services
- **UK Limited Company (LTD) Formation** & Companies House ID Verification
- **US LLC Formation** (Wyoming, Delaware, Florida, New Mexico & more)
- **Fastify Business Services** (Priority setup and onboarding)
- **Wise & PayPal Business Account Assistance** & Payment Gateways
- **Companies House Filings** (Registered Office, UTR, Confirmation Statement, Company Changes)
- **IRS U.S. Tax Assistance** (EIN, ITIN, Annual Returns, BOI Reporting)
- **Web & Software Solutions**

## Tech Stack
- React 18 + TypeScript + Vite 5
- Tailwind CSS + shadcn/ui + Framer Motion
- React Router DOM v7 + TanStack Query

## Development & Build
```bash
npm install
npm run dev      # Starts Vite dev server
npm run build    # Syncs sitemap, builds production bundle, prerenders SEO shells
npm test         # Runs Vitest suite
```

## Optional Environment Variables
Copy `.env.example` to `.env` (or configure in Vercel Project Settings -> Environment Variables):
- `VITE_SUPABASE_URL` — Supabase project URL (required for client auth, database forms, and dashboard)
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Supabase anon/publishable key
- `VITE_GA_MEASUREMENT_ID` — Optional Google Analytics 4 measurement ID (`G-...`)
- `VITE_CRM_EVENT_URL` / `VITE_CRM_EVENT_KEY` — Optional CRM webhook integration
