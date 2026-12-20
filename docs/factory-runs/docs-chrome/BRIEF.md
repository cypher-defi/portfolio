# Brief: docs pages, run B1 — titles, hover and accents

The 14 docs pages still carry what run A removed from the home page: four rotating accent colours (about 600 uses), a hover scale on 137 reading cards, and the same browser title on every page. This run brings them to the home page's system. Claims inside the pages are run B2.

Decision (Enrique, 2026-12-20): neutral text plus one brand blue (`#4353ff`) only on actions and the active state; it applies to the docs pages as well.

## Colour mapping (applied mechanically)

The four accent hues are blue `#A7C8FF` / `rgb(167,200,255)`, green `#6BFF95` / `rgb(107,255,149)`, purple `#C3A6FF` / `rgb(195,166,255)` and red `#FF6B6B` / `rgb(255,107,107)`.

| Found (any of the four hues as X) | Becomes |
|---|---|
| `text-[#X]` | `text-[#E5E5E5]` |
| `bg-[rgba(X,0.05)]` | `bg-white/[0.03]` |
| `bg-[rgba(X,0.1)]` | `bg-white/5` |
| `bg-[rgba(X,0.2)]` | `bg-white/10` |
| `border-[rgba(X,0.2)]` | `border-white/10` |
| `border-[rgba(X,0.3)]` | `border-white/15` |
| `Heading` `color='accent-*'` | `color='primary'`, and the accent values are removed from the `color` prop type |
| `DocsTable` header `text-[#A7C8FF]` | `text-[#A8A8A8]` |

Amendment (Enrique, 2026-12-20, after contract review round 1): the orange `#FF9500`, violet `#9945FF` and amber `#FFC36B` found on the docs pages are mapped the same way (text → `#E5E5E5`; tints → `white/5`, `white/10`, `white/15`). The brand Logo (`src/components/atoms/Logo.tsx`, light blue strokes) is the brand mark and is exempt from AC-003 and AC-005.

## Acceptance criteria

**AC-001 — Each docs page has its own title** (MUST)
Given any of the 14 docs routes,
then `document.title` is "<project> | Cypher Digital", where <project> is the card title on the home page (e.g. "Claw Market | Cypher Digital", "Meridian Finance | Cypher Digital"),
and the meta description is that project's card description;
each set by a `layout.tsx` next to the route's `page.tsx` (the pages are client components and cannot export metadata).

**AC-002 — Reading cards do not move on hover** (MUST)
Given the docs pages,
then no element has `whileHover` (the 137 `whileHover={{ scale: 1.05, y: -5 }}` props are removed), and the entrance animation (`fadeInUp` inside `staggerContainer`) is unchanged.

**AC-003 — No accent hues on the docs pages** (MUST)
Given each of the 14 docs pages fully scrolled,
then no element's computed `color`, `background-color` or `border-*-color` is one of the four accent hues (at any alpha);
headings, card titles, callouts and tags read in the neutral palette; the brand blue appears only where the home page allows it (actions, active state, focus ring).

**AC-004 — Accent system removed at the source** (MUST)
Given the code,
then `Heading`'s `color` prop accepts only `primary`; no file under `src/app/*-docs` or `src/components/molecules` contains the four hex values or their rgba forms;
and the unused `DocsHeader.tsx` (imported nowhere, and full of accent colours) is deleted.

**AC-005 — Home page unaffected** (MUST)
Given the home page,
then it renders the same as after run D, apart from any accent hue it still used through shared components, which also becomes neutral; `tsc --noEmit` and `next build` pass.

## Existing behaviour relied on

- All 14 docs pages are client components (`"use client"` on line 1), so they cannot export `metadata` — src/app/claw-market-docs/page.tsx:1
- The root layout sets one title for every route — src/app/layout.tsx:18
- `Heading` maps `accent-*` colours to the accent CSS variables — src/components/atoms/Heading.tsx:51
- `DocsTable` header cells use `#A7C8FF` — src/components/molecules/DocsTable.tsx:18
- `DocsHeader` is imported by no page (checked with grep, 2026-12-20) — src/components/molecules/DocsHeader.tsx:1
- Every docs page uses `DocsLayout` — src/components/layout/DocsLayout.tsx:1
- Docs cards use `whileHover={{ scale: 1.05, y: -5 }}` with `variants={fadeInUp}` — src/app/claw-market-docs/page.tsx:105
- Card titles and descriptions per docs route live in the home page's project arrays — src/components/sections/WorkSection.tsx:256
- Counted 2026-12-20 across the 14 pages: 230 `text-[#X]`, 84 `bg-[rgba(X,0.1)]`, 84 `border-[rgba(X,0.3)]`, 32 `bg-[rgba(X,0.2)]`, 8 `border-[rgba(X,0.2)]`, 8 `bg-[rgba(X,0.05)]`, 211 `color='accent-*'`, 137 `whileHover`.

## Inputs

Not required: no external input.

## Out of scope

- Any wording or claim inside the docs pages (run B2), including names that differ from the card titles (e.g. "Meridian Vault").
- `/contact`, README, the icon file comments, the video modal "✕", the Work card label sizes (run B3).
- The `--color-accent-*` tokens and `.accent-*` utilities in globals.css, and `Button`'s variants, are removed or neutralised only if AC-003/AC-005 show they still render a hue; otherwise B3 removes them as dead code.

## Verification

`npx tsc --noEmit`; `npm run build`; a grep count of each pattern before and after (must reach 0); Playwright on the local production build for each docs route: `document.title`, a full-page scan of computed colours for the four hues, and a hover check on a card (no transform change); a before/after screenshot of 3 docs pages and the home page at 1440 px.
