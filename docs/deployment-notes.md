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

## Current deployment

- **Production URL:** https://dudesdesign-marketing.vercel.app
- **Vercel project:** `dudesdesign/dudesdesign-marketing` (Astro preset, Node 24)
- **Git remote:** https://github.com/huntsyea/dudesdesign-marketing (auto-deploys `main`)
- No environment variables are required.

Push to `main` triggers a production deploy. Open a PR for a preview URL.

## Hosting alternatives

If you ever need to move off Vercel, any static host works:

- **Netlify** — build `npm run build`, publish `dist`.
- **Cloudflare Pages** — same; set Node version `20+`.

## Domain setup (dudesdesign.com)

The domain is already in the Vercel account but not yet attached to this project.

1. `vercel domains add dudesdesign.com dudesdesign-marketing` (or attach via the dashboard).
2. Point the registrar DNS at Vercel:
   - Apex `@`: A `76.76.21.21` (or ALIAS / ANAME if supported).
   - `www`: CNAME `cname.vercel-dns.com`.
3. HTTPS issues automatically once DNS verifies.
4. Set `www` → apex 301 redirect at the project domain settings.

## Pre-launch checklist

- [x] Real OG image (1200×630 JPG) at `public/og-image.jpg`. SVG removed; default in `BaseLayout.astro` updated. (WEB-12)
- [ ] Favicon `.png` fallback (`public/favicon.png`) added if you want broader email-client compatibility.
- [ ] Update `mailto:hello@dudesdesign.com` to the real intake address (`Footer.astro`, `FinalCTA.astro`) — or swap to a hosted form.
- [ ] Run Lighthouse mobile audit on the deployed preview URL. Target ≥ 90 Performance, ≥ 95 Accessibility/Best Practices/SEO.
- [ ] Manual mobile check at 375px; verify CTA visibility above the fold.
- [ ] Submit `https://dudesdesign.com/sitemap.xml` to Google Search Console after DNS is live.

## Post-launch

- Add analytics only when needed; prefer a lightweight option (Plausible, Vercel Web Analytics).
- Add real proof (logos, before/after, metrics) into `ProofSection.astro` as it accumulates.
- Add per-service detail pages under `src/pages/services/` when sales conversations validate them.

## Launch QA decisions (WEB-12)

- **Mobile nav:** Accepted CTA-only mobile header for v1. Page is a single-route long-form with anchor links (`#services`, `#process`, `#proof`); on mobile, smooth-scroll plus the visible "Book a review" CTA covers intent without adding a hamburger menu, JS, or surface area. Revisit when a second route ships (e.g., `/services/[slug]`).
- **CTA destination:** Accepted `mailto:hello@dudesdesign.com` for MVP. Keeps the site zero-JS and zero-dependency, and matches an early-stage sales motion where a human-replied email is higher-touch than a form. **Future TODO:** swap to a Cal.com booking link or a lightweight form (Formspree/Resend) once intake volume justifies it; centralise the `contactEmail`/`bookingHref` in one place when that happens.
- **Organization schema `sameAs`:** Removed the empty array. Re-add only when real, public profile URLs exist (LinkedIn, Instagram, etc.). Avoiding empty noise in the JSON-LD.

## Known follow-ups

- Sitemap is hand-written; switch to `@astrojs/sitemap` if/when it stops crashing on single-route builds (it crashed during initial scaffolding, so it's intentionally not installed).
- GitHub remote is attached at https://github.com/huntsyea/dudesdesign-marketing — Vercel deploys on every push to `main`.

## Programmatic SEO with Astro

Yes — Astro supports programmatic SEO at least as well as Next.js for static sites, and is generally a better fit because everything is prerendered at build time:

- **Dynamic routes:** `src/pages/services/[slug].astro` with `export async function getStaticPaths()` returning an array of `{ params, props }` generates one static HTML file per entry. Equivalent to Next's `getStaticPaths` + `getStaticProps`.
- **Content Collections:** `src/content/` with a typed schema (Zod) — ideal for service pages, location pages, case studies, blog. Pulled into routes via `getCollection()`.
- **Per-page metadata:** Each page passes its own `title`, `description`, `canonical`, `ogImage` to `BaseLayout.astro` — already wired.
- **Structured data:** Add per-page JSON-LD (`Service`, `LocalBusiness`, `Article`) the same way `Organization` is added in `BaseLayout`.
- **Sitemap at scale:** `@astrojs/sitemap` integration auto-generates entries once there's more than one route. (It crashed on a single-route build during initial scaffolding — re-enable when adding the second page.)
- **RSS:** `@astrojs/rss` for blog/changelog feeds.

Suggested first programmatic-SEO surface: a `services/[slug]` collection (4–8 pages: web design for plumbers, dentists, contractors, etc.) backed by an MDX content collection. That is the highest-leverage SEO move once the homepage settles.
