# Dude’s Web Design Marketing Website

Production marketing site for [dudesdesign.com](https://dudesdesign.com). A single, fast, mobile-first Astro page composed from a small component-driven design system.

## Stack

- [Astro 4](https://astro.build/) — static output, zero client JS by default.
- TypeScript (strict).
- System font stack + scoped CSS per component.
- No animation libraries, no UI kit, no runtime framework.

## Commands

```bash
npm install        # install dependencies
npm run dev        # local dev server at http://localhost:4321
npm run build      # production build → dist/
npm run preview    # serve the built site locally
```

## Project layout

```
.
├── astro.config.mjs
├── docs/
│   ├── design-system.md
│   ├── deployment-notes.md
│   ├── implementation-roadmap.md
│   └── marketing-website-plan.md
├── public/
│   ├── favicon.svg
│   ├── og-image.svg          # placeholder; replace with 1200x630 PNG before launch
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/           # Header, Hero, ProblemSection, ServicesSection,
│   │                         # ProcessSection, ProofSection, FinalCTA, Footer
│   ├── layouts/BaseLayout.astro   # <head>, SEO meta, JSON-LD, skip link
│   ├── pages/index.astro
│   └── styles/global.css     # design tokens, layout primitives, button system
└── tsconfig.json
```

## Design system

All visual tokens live in `src/styles/global.css` — colors, spacing, typography scale, button variants, focus rings. Sections are self-contained Astro components with scoped styles. Adding a new section means a new `.astro` file plus an import in `src/pages/index.astro`.

See `docs/design-system.md` for the full spec.

## SEO + performance baseline

- Title, meta description, canonical, Open Graph, Twitter Card, and Organization JSON-LD all rendered server-side from `BaseLayout.astro`.
- `public/robots.txt` and `public/sitemap.xml` are shipped statically.
- Inline-on-demand stylesheets, compressed HTML, no client JS, no third-party scripts.

## Deployment

See `docs/deployment-notes.md` for hosting recommendations, domain setup, pre-launch checklist, and known follow-ups.

## Brand direction

Premium but not pretentious. Minimal but not empty. Trust-building before trendy. The site should feel like a calm operator who can take a messy small-business website and turn it into a clean revenue asset.
