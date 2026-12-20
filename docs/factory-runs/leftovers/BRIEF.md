# Brief: leftovers, run B3

Runs A to B2b left a list of small items in their review notes: one stale page, a stale README, dead colour code, a text-character icon, small labels and loose wording. This run clears them. Decisions (Enrique, 2026-12-20): `/contact` redirects to the home page's contact form; the README becomes a short, accurate one.

## Acceptance criteria

**AC-001 — `/contact` lands on the contact form** (MUST)
Given a request to `/contact` or `/contact/`,
then the server answers with a permanent redirect to `/#contact` (set in `next.config.ts`), and `src/app/contact/` (its duplicate form, old copy and green accents) is deleted.

**AC-002 — README describes this repo truthfully** (MUST)
Given README.md,
then it is a short document (about 40 lines) that says what the site is (cypher-digital.com, Cypher Digital, Next.js), the stack, how to run and build it, the main folders, and where the run records live (`docs/factory-runs/`);
it makes no claim about projects, years, licences or grades ("Institutional-Grade", "8 protocols", "3+ years", "License MIT" are gone).

**AC-003 — No text-character icon** (MUST)
Given the Work card video modal, then its close control uses Lucide's `X` icon with `aria-label="Close video"` instead of the "✕" character.

**AC-004 — Card labels are readable** (MUST)
Given the Work cards and the video modal, then the metadata labels, tag pills and modal title use 11px text with tracking of 0.12em or less (were 10px with 0.2em / `tracking-widest`).

**AC-005 — Dead colour code is gone** (MUST)
Given the code,
then the `--color-accent-blue/green/red/purple` tokens and the `.accent-*` utilities are removed from globals.css;
`Button`'s unused `secondary`, `outline` and `ghost` variants are removed (only `primary` is used);
`Card`'s `glow` prop is removed, together with every `glow` value passed to it and the `glow` field of the project data;
the per-page `styles` records that map several colour names to one identical class are replaced by the single class;
and `tsc --noEmit` proves nothing still references them.

**AC-006 — Wording says no more than the pages show** (MUST)
Given the docs pages,
then "Comprehensive Testing" headings read "Testing";
"Comprehensive Protections" reads "Protections";
"comprehensive auditability across all simulation components" reads "auditability across the simulation components";
"7 comprehensive research documents" reads "7 research documents";
"A comprehensive NFT marketplace system" reads "An NFT marketplace system";
SwapHub's "Sophisticated liquidity provision" reads "Liquidity provision" and "with efficient price discovery mechanisms" is removed;
MEV's "This represents a structural constraint" reads "In the model, this is a structural constraint";
Tollgate's step "x402 Payment Issued" reads "402 Challenge, Agent Pays";
Solana's "Order Matching" heading and nav item read "Order Flow" (anchor `#order-flow`), and its home card label "MATCHING" reads "ORDERS".

**AC-007 — Client card claims checked** (MUST)
Given the Washdog card, then "real-time Google Places ratings" reads "Google Places ratings refreshed daily" (and its route metadata, if it has one, matches); Rebroker's "real-time chat" stays (socket.io, see TRIAGE.md).

**AC-008 — Icon file is accurate** (SHOULD)
Given `components/icons/index.tsx`, then section comments name only existing projects ("Meridian Vault" → "Meridian Finance"; the RWA Stablecoin, Token Launchpad and ArbWave headers are gone), and the unused `IncomeIcon` and `WhitelistIcon` are deleted.

**AC-009 — Nothing else changes** (MUST)
`tsc --noEmit` and `next build` pass; the computed-colour scan of the home page and the 13 docs pages still finds none of the seven decorative hues (Logo exempt); every docs page title and every lab tab are unchanged.

## Existing behaviour relied on

- `/contact` is linked from nowhere in `src` (grep, 2026-12-20) — src/app/contact/page.tsx:1
- next.config.ts already sets `trailingSlash: true` and `env.BUILD_YEAR` — next.config.ts:2
- README starts "CYPHER - Institutional-Grade DeFi Portfolio" and claims "8 institutional-grade smart contract protocols… 3+ years" — README.md:1
- The modal close button renders "✕" — src/components/sections/WorkSection.tsx:237
- Card labels at 10px: metadata labels, tag pills, modal title — src/components/sections/WorkSection.tsx:197, src/components/sections/WorkSection.tsx:211, src/components/sections/WorkSection.tsx:230
- Accent tokens and utilities — src/app/globals.css:18, src/app/globals.css:148
- Button variants — src/components/atoms/Button.tsx:4
- `glow` is a Card prop used by 13 docs pages and WorkSection — src/components/molecules/Card.tsx:5
- Six identical-class `styles` records in docs pages (grep `const styles: Record<string, string>`)
- Wording locations — src/app/swaphub-dex-docs/page.tsx:254, src/app/solana-predictions-docs/page.tsx:37, src/app/tollgate-docs/page.tsx:234, src/app/mev-liquidation-docs/page.tsx:115
- Solana card label "MATCHING" — src/components/sections/WorkSection.tsx:500
- Icon section comments and unused icons — src/components/icons/index.tsx:77, src/components/icons/index.tsx:109

## Inputs

Not required: no new external input. The redirect has a fixed source and destination.

## Out of scope

- The Logo colour (exempt, Enrique's decision).
- Any further claim audit beyond the Washdog and Rebroker phrases.
- Merging the stacked PRs or SwitchFi #19 (Enrique).

## Verification

`npx tsc --noEmit`; `npm run build` (no `/contact` route); `curl -sI localhost:3100/contact/` shows a 308 with `Location: /#contact`; grep of `src` and README for "✕", "glow", "accent-blue", "Comprehensive", "Sophisticated", "Order Matching", "x402 Payment Issued", "Institutional-Grade": 0; Playwright rendered-text check for the new wording; the computed-colour scan on the home page and 13 docs pages.
