# Dude’s Web Design Design System

## Design North Star

High-trust, mobile-first, premium-minimal. The site should feel like an expert operator: calm, precise, commercially aware, and easy to work with.

## Design References

Primary influence: Stripe-style trust and clarity.
Secondary influence: Apple whitespace and pacing.
Tertiary influence: BMW confidence and dark/light contrast.

This is not a clone of any of those systems. It is a practical synthesis for a small web design agency.

## Tokens

### Color

```css
:root {
  --color-bg: #fbfaf7;
  --color-surface: #ffffff;
  --color-surface-muted: #f3f0ea;
  --color-ink: #101820;
  --color-ink-soft: #3d4852;
  --color-muted: #6b7280;
  --color-border: #e5dfd4;
  --color-brand: #1c3f94;
  --color-brand-hover: #153174;
  --color-accent: #b88746;
  --color-dark: #0b1118;
  --color-dark-soft: #151d27;
  --color-focus: #2563eb;
  --shadow-card: 0 24px 60px rgba(16, 24, 32, 0.10), 0 8px 24px rgba(16, 24, 32, 0.06);
}
```

### Color roles

- Background: warm off-white, not sterile white.
- Ink: deep charcoal/blue-black for premium readability.
- Brand: navy blue for trust and interaction.
- Accent: muted brass used sparingly for status, separators, or small highlights.
- Dark: near-black proof/CTA sections.

### Typography

Recommended first launch: system font stack for speed.

```css
body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--color-ink);
  background: var(--color-bg);
}
```

Type scale:

- Hero display: clamp(2.65rem, 8vw, 5.6rem), weight 650, line-height .95, letter-spacing -0.06em.
- H2: clamp(2rem, 5vw, 3.5rem), weight 620, line-height 1.02, letter-spacing -0.045em.
- H3: clamp(1.25rem, 2.8vw, 1.65rem), weight 620, line-height 1.15.
- Body large: 1.125rem, line-height 1.6.
- Body: 1rem, line-height 1.6.
- Small/meta: .875rem, line-height 1.4.

Rules:
- Use tight headline tracking.
- Keep body text relaxed and scannable.
- Do not center-align long paragraphs.
- Avoid more than two font families.

### Layout

Container:

```css
.container {
  width: min(1120px, calc(100% - 32px));
  margin-inline: auto;
}
```

Spacing scale:

```css
--space-1: .25rem;
--space-2: .5rem;
--space-3: .75rem;
--space-4: 1rem;
--space-5: 1.5rem;
--space-6: 2rem;
--space-7: 3rem;
--space-8: 4rem;
--space-9: 6rem;
```

Responsive section padding:

```css
.section {
  padding-block: clamp(4rem, 9vw, 8rem);
}
```

### Radius

- Buttons: 999px.
- Cards: 20px.
- Small badges: 999px.
- Browser mockups: 24px.

Use rounding to feel approachable, but keep it disciplined. If everything is a pill, nothing is special.

### Buttons

Primary:
- Background: brand navy.
- Text: white.
- Height: 48px minimum.
- Radius: pill.
- Padding: 0 22px.
- Hover: darker navy.
- Focus: visible ring.

Secondary:
- Background: transparent or white.
- Text: ink/brand.
- Border: 1px solid border.
- Same height as primary.

Mobile:
- Primary and secondary hero CTAs stack full-width under 480px.

### Cards

Service cards:
- White surface.
- 1px border.
- 20px radius.
- 28px padding desktop, 22px mobile.
- Subtle card shadow only for featured card.

Proof cards:
- Dark surface.
- Low-contrast border: rgba(255,255,255,.12).
- White headline, muted body.

### Navigation

Desktop:
- Sticky or top static header.
- Compact nav links.
- CTA button on right.
- Subtle translucent background if sticky.

Mobile:
- Simple header with logo and primary contact/review CTA.
- If nav menu is needed, use an accessible button and full-screen panel.
- Do not bury the CTA in a hamburger.

### Imagery / Visual Motifs

Since this is a web design service, use interface artifacts instead of generic stock photos:
- Website audit card.
- Before/after clarity score.
- Mobile viewport preview.
- Performance checklist.
- Conversion path map.

Keep visuals abstract enough to avoid fake-client screenshots.

## Component Inventory

1. Header
2. Hero
3. Trust cue grid
4. Problem cards
5. Service cards
6. Process timeline
7. Proof/stat section
8. Final CTA
9. Footer

## Mobile Standards

- Design mobile first, not desktop-shrunk-later. Revolutionary stuff, apparently.
- Header should not consume excessive vertical space.
- Hero CTA visible within first screen on common phones.
- Cards stack cleanly with 16–20px gutters.
- Minimum touch target: 44px.
- Avoid horizontal scrolling except deliberate carousels, which are probably unnecessary.

## Accessibility Standards

- Focus ring: 2px solid `--color-focus`, 3px offset.
- Contrast: AA minimum.
- Buttons and links have text labels.
- Decorative icons use `aria-hidden="true"`.
- Use semantic headings in order.

## SEO Design Requirements

- H1 in hero only.
- Content sections use descriptive H2s.
- Footer includes business name and primary service language.
- Do not hide meaningful copy inside images or animations.

## Design QA Checklist

- [ ] Does the hero explain the business in five seconds?
- [ ] Are CTAs obvious on mobile?
- [ ] Does the page feel trustworthy before testimonials exist?
- [ ] Are all cards readable on a 375px viewport?
- [ ] Is the design clean without becoming empty?
- [ ] Does every visual element support clarity, trust, or conversion?
