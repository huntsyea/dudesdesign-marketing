# Dude’s Web Design Implementation Roadmap

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Build the first production-ready dudesdesign.com marketing page from the planning docs.

**Architecture:** Static Astro site with reusable sections, global design tokens, SEO metadata, and zero unnecessary client JavaScript.

**Tech Stack:** Astro, TypeScript, CSS, semantic HTML, SVG.

---

## Phase 1: Project Scaffold

### Task 1: Create Astro app in current repository

**Objective:** Add the base static site framework.

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/pages/index.astro`
- Create: `src/styles/global.css`

**Command:**
```bash
npm create astro@latest . -- --template minimal --typescript strict --install
```

**Verification:**
```bash
npm run dev
npm run build
```

Expected: local dev server starts and production build succeeds.

### Task 2: Add base metadata and document shell

**Objective:** Make the homepage SEO-ready from the first commit.

**Files:**
- Modify: `src/pages/index.astro`

**Implementation notes:**
- Set title: `Dude’s Web Design | Mobile-First Websites for Small Businesses`
- Set meta description from marketing plan.
- Add canonical URL: `https://dudesdesign.com/`
- Add Open Graph tags.
- Add Organization JSON-LD.

**Verification:**
- View page source and confirm meta tags render server-side.

## Phase 2: Design System Foundation

### Task 3: Add global CSS tokens

**Objective:** Implement the design system tokens.

**Files:**
- Modify: `src/styles/global.css`

**Implementation notes:**
- Add color variables from `docs/design-system.md`.
- Add spacing variables.
- Add typography scale.
- Add focus-visible styles.
- Add `.container`, `.section`, `.button`, `.button--secondary` utilities.

**Verification:**
```bash
npm run build
```

Expected: CSS compiles and no accessibility-hostile reset is introduced.

### Task 4: Add layout component

**Objective:** Centralize HTML head, metadata, and page wrapper.

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Modify: `src/pages/index.astro`

**Verification:**
- Homepage still renders.
- Metadata is preserved.

## Phase 3: Homepage Sections

### Task 5: Build Header component

**Objective:** Add brand nav with obvious CTA.

**Files:**
- Create: `src/components/Header.astro`
- Modify: `src/pages/index.astro`

**Content:**
- Logo text: “Dude’s Web Design”
- Nav anchors: Services, Process, Proof
- CTA: “Book a review”

**Mobile rules:**
- Keep CTA visible.
- Avoid complex nav unless necessary.

### Task 6: Build Hero component

**Objective:** Communicate the offer instantly.

**Files:**
- Create: `src/components/Hero.astro`
- Modify: `src/pages/index.astro`

**Content:**
Use the hero copy from `docs/marketing-website-plan.md`.

**Visual:**
Right-side audit card with metrics:
- “Mobile clarity”
- “Speed budget”
- “CTA path”
- “SEO basics”

**Verification:**
- On 375px mobile, hero headline and CTA fit without layout breakage.

### Task 7: Build Problem section

**Objective:** Diagnose buyer pain points.

**Files:**
- Create: `src/components/ProblemSection.astro`
- Modify: `src/pages/index.astro`

**Content:**
Use the five problem bullets from the plan.

### Task 8: Build Services section

**Objective:** Present purchasable offers.

**Files:**
- Create: `src/components/ServicesSection.astro`
- Modify: `src/pages/index.astro`

**Cards:**
1. Website Strategy + Audit
2. Landing Page / One-Page Website
3. Full Marketing Website
4. Ongoing Improvements

**CTA:**
“Start with a review”

### Task 9: Build Process section

**Objective:** Reduce uncertainty.

**Files:**
- Create: `src/components/ProcessSection.astro`
- Modify: `src/pages/index.astro`

**Steps:**
Diagnose, Structure, Design, Build, Improve.

### Task 10: Build Proof section

**Objective:** Provide trust before formal case studies.

**Files:**
- Create: `src/components/ProofSection.astro`
- Modify: `src/pages/index.astro`

**Design:**
Dark section with stat/proof cards.

**Proof points:**
- “90+ Lighthouse goal”
- “<2s target load”
- “Mobile-first review”
- “One primary CTA per page”

### Task 11: Build Final CTA section

**Objective:** Convert visitors into reviews/calls.

**Files:**
- Create: `src/components/FinalCTA.astro`
- Modify: `src/pages/index.astro`

**Content:**
Use the final CTA copy from the plan.

### Task 12: Build Footer

**Objective:** Close the page with business info and contact path.

**Files:**
- Create: `src/components/Footer.astro`
- Modify: `src/pages/index.astro`

**Content:**
- Dude’s Web Design
- Short positioning line
- Contact link placeholder
- Copyright

## Phase 4: Quality Gates

### Task 13: Add robots.txt and sitemap support

**Objective:** Prepare SEO crawl basics.

**Files:**
- Create: `public/robots.txt`
- Configure sitemap integration if needed.

### Task 14: Run production checks

**Objective:** Verify launch readiness.

**Commands:**
```bash
npm run build
npm run preview
```

Manual checks:
- Mobile viewport 375px.
- Keyboard tab order.
- Lighthouse mobile.
- Page source SEO tags.
- CTA links.

### Task 15: Create first deployment notes

**Objective:** Document hosting and launch steps.

**Files:**
- Create: `docs/deployment-notes.md`

Include:
- Recommended host.
- Domain setup for dudesdesign.com.
- Environment variables, if any.
- Post-launch checklist.

## Recommended first commit sequence

1. `docs: add marketing website plan`
2. `chore: initialize astro marketing site`
3. `style: add design system tokens`
4. `feat: build homepage sections`
5. `chore: add seo and launch checks`
