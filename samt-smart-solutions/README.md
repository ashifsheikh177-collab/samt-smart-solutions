# SAMT Smart Solutions — Landing Page

Premium B2B landing page for SAMT Smart Solutions, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP-ready structure, and Lenis smooth scroll.

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Import the repo in Vercel.
3. Add the environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy. No further config needed — this is a standard Next.js App Router project.

## Zoho CRM Integration — IMPORTANT

The lead form works **right now**, even without Zoho credentials. `lib/zoho.ts` automatically
runs in **stub mode** when `ZOHO_CLIENT_ID` / `ZOHO_CLIENT_SECRET` / `ZOHO_REFRESH_TOKEN` /
`ZOHO_ORG_ID` are missing — leads are validated, logged server-side, and the form shows a
success state. Nothing breaks and nothing is lost.

To go live with Zoho:
1. Create a Zoho API client in the [Zoho API Console](https://api-console.zoho.in) (Server-based application).
2. Generate a refresh token with `ZohoCRM.modules.leads.ALL` scope.
3. Add `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN`, `ZOHO_ORG_ID` to your
   environment variables (locally in `.env.local`, on Vercel in Project Settings).
4. Redeploy — no code changes required. `lib/zoho.ts` detects the credentials automatically.
5. Check `/api/zoho/status` on your deployed site to confirm it switched to `"mode": "live"`.

## Meta Pixel

Pixel ID `4151996441777306` is wired via `NEXT_PUBLIC_META_PIXEL_ID`. Events fire from:
- Hero CTA → `Lead`
- Get Catalogue → `ViewContent`
- WhatsApp clicks (navbar, floating button, sections) → `Contact`
- Lead form submit → `CompleteRegistration`
- `/thank-you` page view → `Lead`

## What still needs your input before this feels 100% "your" site

- **Real photography** — all image slots are currently premium gradient placeholders (by design, so nothing looks broken). Swap in real furniture/factory photos in `/public/images` and update the `<Image>` sources in `components/sections/*`.
- **Manufacturing video** — drop an MP4 at `/public/videos/manufacturing.mp4`.
- **Client logos** — replace the text marquee in `Trust.tsx` with real logo images once you have client permission.
- **Google Font** — using Inter Tight as the Neue Haas Grotesk fallback (Neue Haas isn't freely licensed). If you own a license, swap the font import in `app/layout.tsx`.
- **GA4 / GTM / Clarity IDs** — optional, add when ready.

## Project Structure

```
app/                    Routes, layout, metadata, API handlers
  api/lead/             Lead submission endpoint (validates + calls Zoho)
  api/zoho/status/      Debug endpoint: check stub vs live mode
  thank-you/            Post-submission landing page
components/
  layout/               Navbar, Footer, WhatsApp float, Pixel/Analytics scripts
  sections/             All landing page sections
  ui/                   Shared UI primitives (Reveal animation wrapper)
lib/                    site-config, zoho client, analytics, whatsapp, zod schema
hooks/                  useCountUp (animated stats)
```
