# Webcrafting Digital Agency

Production-focused Next.js frontend for Webcrafting Digital Agency.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS
- GSAP and ScrollTrigger for scoped motion
- React Hook Form and Zod for project enquiries
- Resend for server-side enquiry email delivery

## Local development

Requirements: Node.js 20.9 or later (use a supported LTS release) and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation and production build

```bash
npm run typecheck
npm run lint
npm run test:contact
npm run build
npm run start
```

To run the SEO smoke check, first start the production server and then run:

```bash
SEO_BASE_URL=http://localhost:3000 npm run test:seo
```

PowerShell equivalent:

```powershell
$env:SEO_BASE_URL = "http://localhost:3000"
npm run test:seo
```

## Environment

Copy `.env.example` to `.env.local` for local contact-form email delivery. Configure a Resend API key and a sender address verified with Resend. These values are server-only; do not use `NEXT_PUBLIC_` variables for secrets. See [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md).

## Routes

- `/` — Homepage
- `/about-us` — Agency overview
- `/services` and `/services/[slug]` — Services
- `/portfolio` and `/portfolio/[slug]` — Work and case studies
- `/insights` and `/insights/[slug]` — Articles
- `/contact` — Project enquiry

Deployment, Nginx, backup and rollback instructions are in [DEPLOYMENT.md](DEPLOYMENT.md), [NGINX_CONFIG.md](NGINX_CONFIG.md), and [BACKUP_AND_ROLLBACK.md](BACKUP_AND_ROLLBACK.md). The production site must not be switched until staging has been reviewed and approved.
