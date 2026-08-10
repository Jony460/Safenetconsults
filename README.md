# SafeNet Consults — Corporate Website

A modern, premium, responsive corporate website for **SafeNet Consults**, a Governance, Risk & Compliance (GRC) consulting firm based in Nigeria.

**Positioning:** Governance. Risk. Compliance. Resilience.

## Tech Stack

- **React 18** + **TypeScript** — UI framework
- **Vite 5** — build tool and dev server
- **Tailwind CSS 3** — styling and design system
- **lucide-react** — icon set
- **Supabase** — stores contact/enquiry form submissions (no paid database required)

No paid APIs, no paid components, no proprietary backend. All source code is exportable and suitable for static hosting (GitHub Pages, Cloudflare Pages, Netlify, Vercel).

## Pages

1. **Home** (`/`) — hero, introduction, services preview, why SafeNet, our approach, CTA
2. **What We Do** (`/what-we-do`) — full service catalogue across six service areas
3. **About Us** (`/about`) — mission, vision, values, approach
4. **Contact** (`/contact`) — enquiry form with confirmation state

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install & Run

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Build for Production

```bash
npm run build      # outputs to dist/
npm run preview     # preview the production build locally
```

### Type Checking

```bash
npm run typecheck
```

## Project Structure

```
src/
  components/      Reusable UI (Navbar, Footer, Button, cards, Reveal, etc.)
  lib/             Routing, site config, Supabase client, scroll-reveal hook
  pages/           One file per page (Home, WhatWeDo, About, Contact)
  App.tsx          Router + layout shell
  index.css        Tailwind layers + base styles
```

## Editing Content

- **Contact details** (email, phone, location): `src/lib/site.ts`
- **Services and values**: the page files in `src/pages/`
- **Brand colours and fonts**: `tailwind.config.js`
- **SEO metadata**: `index.html`

## Enquiry Form

The contact form submits to a Supabase `enquiries` table. Supabase credentials
are pre-configured in the environment — no manual setup is required.

To connect a different form-handling service instead, replace the insert logic
in `src/pages/ContactPage.tsx` with your preferred endpoint.

## Deployment

The site is a static SPA — deploy the `dist/` folder to any static host. Because
routing uses the URL hash, no server-side rewrite rules are required.

## License

© 2026 SafeNet Consults. All rights reserved.
