# Deployment Guide — Options Dealers Website

## Prerequisites

- Node.js 18+ and npm 9+
- A [Vercel](https://vercel.com) account (free tier is sufficient for launch)
- The repository pushed to GitHub / GitLab / Bitbucket

---

## 1. Environment variables

Copy `.env.example` to `.env.local` and fill in values before building locally:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Optional | Enables AI-enriched WhatsApp messages. Get one at console.anthropic.com. |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full production URL (no trailing slash). Used for OG tags and canonical links. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | Destination WhatsApp in E.164 without `+` (default: `17879130101`). |

---

## 2. Local production build

```bash
npm run build   # compile + export
npm run start   # serve on http://localhost:3000
```

Fix any TypeScript or ESLint errors before proceeding.

---

## 3. Deploy to Vercel

### First deploy (new project)

```bash
npx vercel           # follow the CLI prompts
```

Or connect the repo through the Vercel dashboard at vercel.com/new.

### Environment variables on Vercel

In the Vercel dashboard → Project Settings → Environment Variables, add:

- `ANTHROPIC_API_KEY` — Production + Preview
- `NEXT_PUBLIC_SITE_URL` — Production only (`https://optionsdealers.com`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Production + Preview (`17879130101`)

### Subsequent deploys

Push to `main` — Vercel deploys automatically.  
Pull requests get a preview URL automatically.

---

## 4. Custom domain

1. Vercel dashboard → Project → Domains → Add `optionsdealers.com`
2. At your DNS registrar (e.g., GoDaddy, Namecheap) add:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
3. SSL is provisioned automatically by Vercel.

---

## 5. Pre-launch checklist

- [ ] `lot-hero.jpg` converted to WebP (≤ 200 KB) and updated in `public/images/`
- [ ] Real car photos from the lot uploaded to `public/images/` (or INV360 CDN wired up)
- [ ] `ANTHROPIC_API_KEY` set in Vercel if AI enrichment is wanted
- [ ] Google review count verified (currently 4.8★ · 8 reviews — update if changed)
- [ ] `next/image` migration done for Hero (add `priority` prop for LCP)
- [ ] Lighthouse mobile score ≥ 90 on production URL
- [ ] OG images render correctly on WhatsApp/Facebook link preview
- [ ] `/robots.txt` and `/sitemap.xml` confirmed accessible

---

## 6. Post-launch

- Wire up **INV360 API** — replace `src/data/mockCars.ts` with live API calls once credentials arrive from inventario360.com
- Enable **Vercel Analytics** (zero-config, privacy-friendly) under Project → Analytics
- Set up **Vercel Speed Insights** for real-user performance data
