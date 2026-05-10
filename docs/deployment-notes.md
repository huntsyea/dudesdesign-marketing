# Deployment Notes — dudesdesign.com

## Stack

- Astro 4 (static output, zero client JS).
- System font stack, scoped component CSS.
- Single page (`/`), with `robots.txt`, `sitemap.xml`, and Organization JSON-LD.

## Local commands

```bash
npm install   # one-time
npm run dev   # local dev server (port 4321)
npm run build # production build → dist/
npm run preview
```

## Recommended hosting

Any static host works. Recommended order of preference:

1. **Vercel** — zero-config for Astro, free TLS, instant previews. Set the project root to this repo, framework preset `Astro`, build command `npm run build`, output `dist`.
2. **Netlify** — same idea, build `npm run build`, publish `dist`.
3. **Cloudflare Pages** — same idea; set Node version `20+`.

No environment variables are required for the first launch.

## Domain setup (dudesdesign.com)

1. Buy/own `dudesdesign.com` at the registrar.
2. Add the domain in Vercel/Netlify project settings.
3. Point the registrar DNS at the host:
   - Apex `@`: A/ALIAS as instructed by the host.
   - `www`: CNAME to the host.
4. Enable HTTPS (auto on Vercel/Netlify/CF Pages).
5. After DNS propagates, set `www` → apex 301 redirect at the host.

## Pre-launch checklist

- [ ] Real OG image (1200×630 PNG/JPG) replaces `public/og-image.svg`. Update default in `src/layouts/BaseLayout.astro` if filename changes.
- [ ] Favicon `.png` fallback (`public/favicon.png`) added if you want broader email-client compatibility.
- [ ] Update `mailto:hello@dudesdesign.com` to the real intake address (`Footer.astro`, `FinalCTA.astro`) — or swap to a hosted form.
- [ ] Run Lighthouse mobile audit on the deployed preview URL. Target ≥ 90 Performance, ≥ 95 Accessibility/Best Practices/SEO.
- [ ] Manual mobile check at 375px; verify CTA visibility above the fold.
- [ ] Submit `https://dudesdesign.com/sitemap.xml` to Google Search Console after DNS is live.

## Post-launch

- Add analytics only when needed; prefer a lightweight option (Plausible, Vercel Web Analytics).
- Add real proof (logos, before/after, metrics) into `ProofSection.astro` as it accumulates.
- Add per-service detail pages under `src/pages/services/` when sales conversations validate them.

## Known follow-ups

- Sitemap is hand-written; switch to `@astrojs/sitemap` if/when it stops crashing on single-route builds (it crashed during initial scaffolding, so it's intentionally not installed).
- No GitHub remote configured. To attach: create the empty repo at GitHub, then `git remote add origin git@github.com:<org>/<repo>.git && git push -u origin main`.
