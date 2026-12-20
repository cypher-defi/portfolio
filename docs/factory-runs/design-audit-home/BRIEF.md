# Brief: design-audit fixes, run A — home page and shared pieces

A slop audit (`mengto-audit-ai-design-slop`) and an animation review (`emil-review-animations`) of
https://cypher-digital.com on 2026-12-20 found defects on the home page and in shared components.
This run fixes them; run B covers the 17 docs pages. Decisions (Enrique, 2026-12-20): one brand blue
(`#4353ff`) only on actions and active states, everything else neutral; remove the "/ Section"
eyebrows; stats are static numbers.

Motion values come from `emil-animate` / `emil-review-animations` STANDARDS.md:
`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; hover and colour changes 150 ms; UI state changes ≤ 300 ms.

## Acceptance criteria

**AC-001 — Docs navigation does not collide** (MUST)
Given any docs page at 1024, 1280 and 1440 px wide,
when the page renders,
then the protocol name and the first nav link have visible space between them, and no nav label wraps onto two lines.

**AC-002 — Stats are real numbers in the server HTML** (MUST)
Given the home page,
when it is fetched without JavaScript (`curl`),
then the HTML contains `20+`, `600+`, `5+` and `3` next to their labels, and never `0+`; no count-up runs on the client.

**AC-003 — Hero heading reads as words** (MUST)
Given the hero H1,
when its `textContent` is read,
then the words are separated by spaces ("Full-Stack Engineering AI, Blockchain and Cloud Services"), and the visual word spacing is unchanged.

**AC-004 — Expertise copy matches its content** (MUST)
Given the Expertise section with four items,
then its supporting line says "Four domains. One engineer." (the second line, "Production-grade, end to end.", stays).

**AC-005 — No decorative eyebrows; readable small text** (MUST)
Given the home page,
then the "/ Technology Stack", "/ Capabilities", "/ Selected Work" and "/ Contact" labels and the hero "FULL STACK ENGINEER" decode label are gone;
and hero CTAs, desktop nav links, the Connect button and the Work tabs render at 12 px or larger, with tracking of 0.12em or less.

**AC-006 — One accent** (MUST)
Given the Expertise icons and the Work project cards,
then the icons are neutral (`#A8A8A8`, `#E5E5E5` on hover of the row), and a card's hover state is a neutral border change with no coloured glow shadow;
and `#4353ff` remains only on the CTAs, the Connect button, the active Work tab and the contact form's focus ring.

**AC-007 — Reduced motion is respected** (MUST)
Given `prefers-reduced-motion: reduce`,
when the home page loads and is scrolled,
then framer-motion animations run without movement (opacity only or none) via `MotionConfig reducedMotion="user"`, and the hero pixel grid does not animate.

**AC-008 — Motion within budget** (MUST)
Given the files changed in this run,
then none uses `transition-all` or `transition` without named properties;
the nav's scrolled-state change is `background-color, border-color, box-shadow` over 200 ms with `--ease-out`;
link, button and tab colour changes are 150 ms;
the hero CTAs are fully visible by 0.6 s after load, and the per-word blur is at most 4 px;
switching Work tabs is a crossfade of 150 ms or less with no stagger and no vertical movement;
and hover-only motion (arrow nudges, icon scale) is inside `@media (hover: hover) and (pointer: fine)`.

**AC-009 — Housekeeping** (SHOULD)
Given the footer, the copyright year is the current year, computed at build time;
and `AuraHero.tsx`, `AnimatedHero.tsx`, `ui/MercuryCursor.tsx`, `PixelReveal.tsx` and the unused `scaleOnHover` / `cardHover` exports are deleted, with `npx tsc --noEmit` and `npm run build` still passing.

## Existing behaviour relied on

- Hero words are rendered as `inline-block` spans with a right margin and no space characters — src/components/sections/HeroSection.tsx:34
- Hero label is a per-character CSS decode animation — src/components/sections/HeroSection.tsx:54
- Hero CTA wrapper enters at `delay: 0.9, duration: 0.7` — src/components/sections/HeroSection.tsx:146
- Hero words start at `filter: blur(10px)` — src/components/sections/HeroSection.tsx:37
- Hero CTAs are 9–10 px uppercase with `transition-all duration-300` — src/components/sections/HeroSection.tsx:154
- The hero label text comes from `HERO_DATA.label` — src/app/page.tsx:12
- `CountUp` starts from `useState(0)`, so the server renders `0` — src/components/sections/StatsSection.tsx:23
- Expertise has four items and says "Three domains" — src/components/sections/ExpertiseSection.tsx:52, src/components/sections/ExpertiseSection.tsx:161
- Expertise icons use four accent colours — src/components/sections/ExpertiseSection.tsx:36
- Expertise hover arrow uses ungated `group-hover:translate-x-1` with `transition-all` — src/components/sections/ExpertiseSection.tsx:132
- Nav uses `transition-all duration-700 ease-in-out` for the scrolled state — src/components/navigation/Navigation.tsx:97
- Nav left group (back, protocol name) sits directly next to the links group, which has `gap-8` — src/components/navigation/Navigation.tsx:107, src/components/navigation/Navigation.tsx:137
- Work tabs use `transition-all duration-500` and the blue active state — src/components/sections/WorkSection.tsx:856
- Work tab switch uses `AnimatePresence mode="wait"` with an 0.08 s stagger — src/components/sections/WorkSection.tsx:868, src/components/sections/WorkSection.tsx:877
- Work project cards pass a per-project `glow` colour to `Card` — src/components/sections/WorkSection.tsx:120
- `Card` maps each glow to a coloured hover shadow and border — src/components/molecules/Card.tsx:21
- `Button` uses `transition-all duration-300` — src/components/atoms/Button.tsx:16
- Footer year is hard-coded "© 2025" and icons scale on ungated hover — src/components/navigation/Footer.tsx:39, src/components/navigation/Footer.tsx:15
- `PixelGrid` only skips on narrow screens, never on reduced motion — src/components/PixelGrid.tsx:13
- Reduced motion is handled only in CSS, which framer-motion's JS animations ignore — src/app/globals.css:101
- The root layout is a server component (no `"use client"`), so `MotionConfig` needs a small client wrapper — src/app/layout.tsx:26
- `scaleOnHover` and `cardHover` have no importers; `fadeInUp` and `staggerContainer` are used by the docs pages and stay — src/components/animations/variants.ts:18
- None of `AuraHero`, `AnimatedHero`, `MercuryCursor`, `PixelReveal` is imported anywhere (checked with grep, 2026-12-20).

## Inputs

Not required: no new external input. The contact form and `/api/contact` are not touched.

## Out of scope

- The 17 docs pages and `DocsHeader.tsx`, `src/app/contact/page.tsx` (run B), apart from the shared `Navigation`, `Card` and `Button` fixes, which they inherit.
- The Inter typeface (flagged by `frontend-design`); a type change is a separate design decision.
- The tech-stack marquee (kept; its hover pause is not motion).

## Verification

`npx tsc --noEmit`; `npm run build`; `curl` of the built home page for AC-002; Playwright render of the local build vs production at 1440 and 390 px, with and without `prefers-reduced-motion`, plus one docs page at 1024, 1280 and 1440 px for AC-001; `grep` for `transition-all` and the deleted names.
