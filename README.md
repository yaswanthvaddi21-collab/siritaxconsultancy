# Siri Tax Consultancy

A premium, SaaS-quality marketing website for **Siri Tax Consultancy** — a professional tax &
compliance firm in Srikakulam, Andhra Pradesh, India. Built to generate high-quality business leads.

Modern · Fast · Minimal · Elegant. Dark-premium theme (black / deep navy / royal blue) with
glassmorphism and soft glow — reference quality inspired by Stripe, Vercel, Linear and Framer.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict, `noUncheckedIndexedAccess`, no `any`)
- **Tailwind CSS 3.4** — custom design system, Tailwind-only styling
- **Framer Motion** — reusable, accessibility-aware motion (global reduced-motion support)
- **Lucide React** — icons (resolved through a curated registry)
- **clsx** + **tailwind-merge** — class composition

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Scripts

| Script            | Purpose                          |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Production build                 |
| `npm run start`   | Serve the production build       |
| `npm run lint`    | ESLint (next/core-web-vitals)    |
| `npm run typecheck` | `tsc --noEmit` strict type check |

## Configuration

Copy `.env.example` to `.env.local` and set the canonical URL:

```bash
NEXT_PUBLIC_SITE_URL=https://www.siritaxconsultancy.in
```

Before go-live, update the placeholders in **`lib/config/site.ts`** (phone number, WhatsApp number and
street address — formatted for easy find-and-replace). All business data lives in `lib/content`, so
copy changes never require touching components.

The contact form posts to **`app/api/contact/route.ts`**, which validates submissions and returns a
provider-agnostic acknowledgement. Wire the single `TODO` there to your email/CRM (Resend, Nodemailer,
a webhook, etc.) to start receiving leads.

## Architecture

Built on SOLID, DRY and KISS principles with a strict separation of concerns:

```
app/                 # App Router routes, layouts, sitemap, robots, OG image, API
components/
  home/  about/  services/  contact/  knowledge/  gst/   # feature sections
  layout/            # navbar, footer, mobile menu, scroll progress
  ui/                # design-system primitives (Button, Card, Section, …)
  shared/            # cross-cutting (Logo, CTA, PageHeader, FAQ accordion, …)
  seo/               # JSON-LD renderer
  providers/         # global MotionConfig provider
lib/
  config/            # site config, navigation, SEO metadata factory
  content/           # ALL business content (services, faqs, articles, …)
  seo/               # schema.org / JSON-LD builders
  motion/            # reusable Framer Motion variants
  icons/             # curated Lucide icon registry
  utils/             # cn(), formatting, GST calculation logic
types/               # shared, strongly-typed domain models
hooks/               # reusable client hooks
```

**Content never lives in components.** Add or edit a service in `lib/content/services.ts` and it
automatically appears in the services grid, detail pages, sitemap, footer and structured data.

## Features

- **10 page types**: Home, About, Services (+ 22 detail pages), GST Calculator, Knowledge Center
  (+ articles), FAQ, Contact, Privacy Policy, Terms, custom 404.
- **Interactive GST calculator** with add/remove GST, CGST/SGST/IGST split, validation.
- **SEO**: per-page metadata, OpenGraph + Twitter cards, canonical URLs, JSON-LD
  (`ProfessionalService`, `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`, `Article`), dynamic
  `sitemap.xml`, `robots.txt`, web manifest and a generated OG image.
- **Accessibility**: skip link, semantic landmarks, ARIA on interactive widgets, visible focus
  rings, keyboard-navigable menus, and reduced-motion honoured globally.
- **Performance**: static generation for all content pages, `optimizePackageImports` tree-shaking,
  lazy-loaded map, CSS-driven marquees, no layout shift.

## Deployment

Zero-config deploy to **Vercel** — `npm run build` passes cleanly with all 45 routes statically
generated. Set `NEXT_PUBLIC_SITE_URL` in your Vercel project's environment variables.
