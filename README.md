# WORLDBUILDING — Next-Generation 3D Interactive Digital Agency Website

**Tagline:** One World. Every Business Solution.  
**Statement:** We Don't Just Build Websites. We Build Businesses.

## What Was Built

- **Original Geometric Brand Identity** (`src/components/WorldLogo.tsx`, `public/images/worldbuilding-logo.svg`, `src/app/icon.svg`) combining the letter **W**, an abstract **globe**, and interconnected modular nodes.
- **Automatic Curved 3D Hero Gallery** (`src/components/HeroGallery3D.tsx`) with continuous infinite motion, perspective depth, drag/swipe controls, pause/resume toggle, and clickable concept project preview modals.
- **Cinematic Full-Screen Service Showcases** (`CODE`, `CREATE`, `BUILD`, `RANK`, `GROW`, `SCALE`) using the exact color palette (`#101010`, `#FFFFFF`, `#FAFAF7`, `#D5FF40`, `#2454FF`, `#FF268C`, `#FF641F`, `#00B894`).
- **Interactive 3D Business Configurator** (`src/components/BusinessConfigurator.tsx`) where selecting services dynamically spawns colored 3D orbiting modules around the central Three.js globe. Includes a 5-step flow, sticky bottom action bar, summary modal, and backend submission.
- **15 Main Pages + Supporting Pages**:
  1. `/` (Home)
  2. `/about`
  3. `/services`
  4. `/software-development`
  5. `/app-development`
  6. `/website-development`
  7. `/ecommerce-development`
  8. `/seo`
  9. `/digital-marketing`
  10. `/google-business-profile`
  11. `/crm-automation` (CRM, Attendance Management & Automation)
  12. `/portfolio` + `/portfolio/[slug]` (14 Concept Projects)
  13. `/industries` (12 Sectors)
  14. `/build-your-business`
  15. `/contact`
  - Plus `/privacy-policy`, `/terms`, and `/admin`.
- **Backend APIs & Protected Admin Dashboard**:
  - `POST /api/leads` (rate-limited, validated server-side)
  - `GET /api/leads`, `PATCH /api/leads/[id]`, `DELETE /api/leads/[id]` (admin-protected)
  - `GET / POST / DELETE /api/admin/auth`
  - Supports **Supabase / PostgreSQL** (`supabase/schema.sql`) with automatic local JSON fallback (`.data/leads.json`) when Supabase credentials are unset.
  - Admin Console features KPI summary, lead filtering, status management (`New`, `Contacted`, `Qualified`, `Proposal Sent`, `Negotiation`, `Converted`, `Closed`), CSV export, portfolio/services overview, and environment status.

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Visit `http://localhost:3000` (and `/admin` for the dashboard).

## Production Build & Deployment

```bash
npm run build
npm run start
```

Deploy directly to Vercel or any Node.js host after setting your environment variables from `.env.example`.

## External Integrations Requiring Credentials

- **Supabase PostgreSQL**: Set `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY`, then run `supabase/schema.sql`.
- **Admin Authentication**: Set strong values for `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
- **Company Contact & WhatsApp**: Set `NEXT_PUBLIC_COMPANY_EMAIL`, `NEXT_PUBLIC_COMPANY_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, and `NEXT_PUBLIC_COMPANY_LOCATION`.
