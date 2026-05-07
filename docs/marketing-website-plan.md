# Dude’s Web Design Marketing Website Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Create a fast, mobile-first, high-trust marketing page for Dude’s Web Design at dudesdesign.com.

**Architecture:** Start with a static, single-page Astro site so the first launch is fast, SEO-clean, and easy to host. Build a small design system first, then compose the homepage from reusable sections rather than hard-coding one giant blob of HTML like it’s 2007 and we’ve learned nothing.

**Tech Stack:** Astro, TypeScript, semantic HTML, scoped CSS/CSS modules, optimized SVG/icons, static hosting.

---

## 1. Strategic Positioning

### Primary buyer
Small business owners and lean teams who need a website that looks credible, loads fast, explains the offer clearly, and turns visitors into leads.

### Core promise
“We turn unclear, underperforming websites into clean, trustworthy conversion assets.”

### Brand personality
- Calm, direct, competent.
- Premium without looking like a fake luxury candle brand.
- Simple enough for non-technical buyers.
- Confident enough to signal real web craft.

### Messaging pillars
1. Clarity: We make the offer obvious.
2. Trust: We make the business feel credible quickly.
3. Speed: We ship performant websites without bloat.
4. Conversion: We design around leads, calls, and next steps.
5. Maintenance sanity: The site should be easy to update, not a hostage situation.

### Differentiation
Most agency sites either over-design themselves into unusable art projects or under-design themselves into Canva soup. Dude’s Web Design should land in the useful middle: refined, practical, persuasive, and fast.

## 2. Recommended Site Structure

### Section 1: Hero
Objective: Explain the offer in under five seconds.

Content:
- Eyebrow: “Web design for serious small businesses”
- Headline: “A sharper website for the business you’re actually building.”
- Subhead: “Dude’s Web Design creates fast, mobile-first marketing sites that make your offer clear, earn trust, and turn more visitors into leads.”
- Primary CTA: “Book a website review”
- Secondary CTA: “See the process”
- Trust cues: “Mobile-first”, “SEO-ready”, “Performance-focused”, “Built to convert”

Design notes:
- Big editorial headline, tight line-height.
- White/light warm background with a premium navy/charcoal text system.
- A right-side “site audit card” or browser mockup showing measurable improvements.
- Mobile: CTAs stack full width; trust cues become a compact 2x2 grid.

### Section 2: Problem/Diagnosis
Objective: Make the visitor feel seen.

Content blocks:
- “Your site looks fine, but it isn’t doing its job.”
- Common issues:
  - Visitors can’t tell what you do fast enough.
  - The mobile experience feels like an afterthought.
  - The design doesn’t match the quality of the business.
  - The CTA path is vague or buried.
  - The site is slow, bloated, or difficult to update.

Design notes:
- Use restrained cards with one-line punchy copy.
- Avoid fearmongering; keep it diagnostic and professional.

### Section 3: Services
Objective: Show what can be bought.

Recommended offers:
1. Website Strategy + Audit
   - Existing site review, clarity map, conversion recommendations.
2. Landing Page / One-Page Website
   - Fast launch for service businesses, campaigns, or new offers.
3. Full Marketing Website
   - Homepage, core pages, service pages, SEO basics, design system.
4. Ongoing Improvements
   - Monthly testing, speed fixes, content updates, CRO improvements.

Design notes:
- Three or four cards max.
- Include “Best first step” badge on Website Strategy + Audit.
- CTA under section: “Start with a review”.

### Section 4: Process
Objective: Reduce buyer anxiety.

Process:
1. Diagnose — clarify goals, audience, offer, existing friction.
2. Structure — map pages, messages, CTAs, and proof.
3. Design — create a clean visual direction and responsive system.
4. Build — implement fast, accessible, SEO-ready pages.
5. Improve — review performance and conversion opportunities.

Design notes:
- Horizontal timeline on desktop.
- Vertical numbered list on mobile.
- Keep each step short; nobody came here to read a procurement manual.

### Section 5: Proof / Trust
Objective: Build confidence before case studies exist.

If no case studies yet, use proof substitutes:
- “Built around mobile behavior.”
- “SEO basics included from the start.”
- “Performance budget before launch.”
- “Clear handoff and ownership.”
- “No mystery plugin pile.”

Later upgrades:
- Client logos.
- Before/after screenshots.
- Speed and conversion metrics.
- Testimonials.

Design notes:
- Use a dark premium section here for contrast.
- Include metric-style cards: “<2s target load”, “90+ Lighthouse goal”, “Every page has one primary CTA”.

### Section 6: Featured CTA
Objective: Convert.

Content:
- Headline: “Want to know what your website is costing you?”
- Body: “Book a short website review. We’ll identify the biggest clarity, trust, mobile, and conversion issues — then tell you what to fix first.”
- CTA: “Book a website review”

Design notes:
- Make this the strongest CTA block.
- Mobile full-width button, high contrast.

### Section 7: Footer
Content:
- Logo/name.
- Short positioning sentence.
- Email/contact link.
- Social links if available.
- Copyright.
- Local/service-area SEO text if relevant.

## 3. Visual Direction

### Recommended design hybrid
Use a Stripe-style trust system with Apple/BMW restraint:
- Stripe influence: deep navy text, refined light typography, elevated cards, clean SaaS/finance trust cues.
- Apple influence: whitespace, cinematic section pacing, no unnecessary colors.
- BMW influence: sharp confidence, minimal decoration, dark premium proof section.

### Avoid
- Generic gradient blobs.
- Overused “we build beautiful websites” language.
- AI-art mascot nonsense.
- Tiny mobile buttons.
- Heavy animation libraries.
- SEO keyword stuffing. Google is not a raccoon; don’t feed it garbage.

## 4. SEO Plan

### Primary page title
Dude’s Web Design | Mobile-First Websites for Small Businesses

### Meta description
Dude’s Web Design builds fast, mobile-first marketing websites that clarify your offer, build trust, and turn more visitors into leads.

### Target keyword themes
- web design for small business
- mobile-first web design
- marketing website design
- website redesign for service business
- website audit for small business

### Technical SEO basics
- One H1 only.
- Logical H2 hierarchy.
- Descriptive title and meta description.
- Open Graph/Twitter meta tags.
- Canonical URL for dudesdesign.com.
- JSON-LD Organization schema.
- XML sitemap and robots.txt once framework is added.
- Clean internal anchors for services/process/contact.

## 5. Performance Standards

### Initial budget
- Lighthouse Performance target: 90+ mobile.
- JS payload: keep minimal; no client-side framework unless needed.
- Images: responsive, compressed, lazy-loaded below the fold.
- Fonts: system font or one carefully loaded family.
- CSS: critical styles lightweight, no large component libraries.

### Core Web Vitals targets
- LCP: under 2.5s.
- CLS: under 0.1.
- INP: under 200ms.

## 6. Accessibility Standards

- Semantic landmarks: header, nav, main, section, footer.
- Visible keyboard focus states.
- 44px minimum touch targets for mobile CTAs.
- Color contrast WCAG AA minimum.
- Skip link.
- Form labels if a contact form is added.
- No text baked into images.

## 7. Conversion Standards

- Primary CTA visible in hero and repeated near final section.
- Every major section supports the CTA or reduces purchase anxiety.
- Avoid equal-weight CTA clutter.
- Contact path should be obvious on mobile without scrolling back to nav.
- Use proof substitutes until real case studies exist.

## 8. Launch Checklist

- [ ] Domain set to dudesdesign.com.
- [ ] HTTPS active.
- [ ] Page title/meta description finalized.
- [ ] OG image created.
- [ ] Favicon and app icons added.
- [ ] Lighthouse mobile audit run.
- [ ] Accessibility scan run.
- [ ] Contact CTA tested.
- [ ] Analytics installed only if lightweight and useful.
- [ ] Sitemap submitted after launch.
