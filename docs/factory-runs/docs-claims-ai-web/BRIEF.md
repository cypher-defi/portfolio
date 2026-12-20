# Brief: docs claims, run B2b — AI & Agents and Web Apps pages

The same read-only audits that drove run B2a checked the remaining docs pages. For the six pages kept here they found 74 contradicted, 62 weak and 2 unverifiable claims. This run corrects them, removes Claw Market (its repo is a landing page only), and brings the matching home cards in line.

The specification is the evidence tables, row by row:
- `docs/factory-runs/docs-claims/evidence/claims-2.md`, sections 3–4 — Tollgate, Solana Predictions SDK
- `docs/factory-runs/docs-claims/evidence/claims-3.md`, sections 1–4 — Ledgerling, River Labs, Lenda Finance, SwitchFi

Decisions (Enrique, 2026-12-20): the "proposed fix" column is the wording standard; every licence badge is removed; Claw Market's card and docs page are removed; claims stay technical; nothing new is claimed that the tables did not verify.

## Acceptance criteria

**AC-001 — Every contradicted claim is corrected** (MUST)
Given each CONTRADICTED row for the six pages,
then the page no longer makes that claim: replaced by the row's proposed fix (tightened, never widened) or removed where the fix says "remove".

**AC-002 — Every weak claim is corrected** (MUST)
Same rule for each WEAK row; rows offering "add a LICENSE file or remove" → the badge is removed.

**AC-003 — Unverifiable claims are removed** (MUST)
Solana's "No off-chain fund custody" and River Labs' "fully operational platform serving real users" are removed or replaced with the table's measured wording ("Deployed at riverlabs-ai.com.").

**AC-004 — Pages describe what was built** (MUST)
Given the corrected pages,
then: Tollgate says Base Sepolia (not Base), "x402-style", no "atomic" or "tamper-proof";
Solana Predictions SDK describes a client SDK (REST/WS client for an off-chain CLOB, settlement instructions stubbed), with no CLOB engine, Solana programs, escrow, market orders or trustless resolution;
Ledgerling describes fail-fast sequential execution with charge disclosure and a rule-based classifier (no "atomic", rollback, refund or "NLP");
River Labs describes the consultancy website (PT/EN/ES, diagnostic intake, contact to email);
Lenda Finance lists the current API routes (`/auth/register`, `/auth/login`, `/auth/me`, `/assets/preview`, `/assets`, `/loans/evaluate`, `/loans`, `/loans/{id}/repay`, `/position`), LTV ratios (property 70% / crypto 50% / car 60%, liquidation 85/65/75%) and statuses pending/active/repaid/rejected/liquidated, with no AWS RDS;
SwitchFi says "Frontend", mock USD prices with on-chain reserves, Arbitrum, and drops the features it lacks.
Each endpoint, ratio and status is re-checked against the clone (`scratchpad/b2/repos/…`) before it is written.

**AC-005 — Claw Market is gone** (MUST)
Given the site,
then the Claw Market card is removed from the lab's AI & AGENTS tab, `/claw-market-docs` (page and layout) is deleted and returns 404, and icons used only by that page are deleted; nothing else links to it.

**AC-006 — Home cards agree with the pages** (MUST)
Given the home cards for Tollgate, Solana Predictions SDK, Ledgerling, Lenda Finance and SwitchFi,
then they repeat no corrected claim: Tollgate says Base Sepolia and x402-style (values and tags); Solana describes a client SDK (no "on-chain SPL token settlement" as built, no "OFF-CHAIN CLOB" engine value); Ledgerling has no "atomically", "ATOMIC" or "NLP"; Lenda has no "in real time"; SwitchFi has no "real-time";
and each changed card description is updated in that route's `layout.tsx` metadata.

**AC-007 — No licence badges** (MUST)
No "License:" tag remains on the six pages.

**AC-008 — Nothing new is claimed** (MUST)
Statuses stay as set in run C; positive findings the pages never claimed (e.g. SwitchFi's real Arbitrum contract writes beyond what the fix column says, Solana's 91 tests) are added only where a row's proposed fix includes them.

**AC-009 — Build and lab intact** (MUST)
`tsc --noEmit` and `next build` pass; the AI & AGENTS tab shows Tollgate, Solana Predictions SDK and Ledgerling; no layout gaps from removed items.

Amendments (2026-12-20, after contract review round 1): (1) claims-3.md §2 row 114-117 names the wrong route; the `lib/diagnostic-steps.ts` form posts to `/api/diagnostic-free` (river-labs `app/[lang]/diagnostic/page.tsx:266`), which the page uses. (2) The Verification ban list was too broad: "verified on Base" matches the required "verified on Base Sepolia", and "agent infrastructure" matches Tollgate's SUPPORTED badge "AI Agent Infrastructure"; both are accepted, the ban targeted River Labs' old copy. (3) The Expertise AI line on the home page is corrected too (it repeated the removed Claw Market, "NLP" and plain "x402").

## Existing behaviour relied on

- Card texts for these projects (Tollgate "verified on Base", Solana "on-chain SPL token settlement", Claw Market card, Ledgerling "executes them atomically" / "ATOMIC" / "NLP", Lenda "in real time", SwitchFi "real-time on-chain interactions") — src/components/sections/WorkSection.tsx:467, src/components/sections/WorkSection.tsx:492, src/components/sections/WorkSection.tsx:515, src/components/sections/WorkSection.tsx:540, src/components/sections/WorkSection.tsx:673, src/components/sections/WorkSection.tsx:700
- The AI & AGENTS tab is built from `AI_AGENT_PROJECTS` — src/components/sections/WorkSection.tsx:464
- Docs route metadata descriptions copy the card descriptions — src/app/tollgate-docs/layout.tsx:5
- Page claims and line numbers as in the evidence tables (copy unchanged since the audit; B1 changed only classes and hover props).

## Inputs

Not required: copy changes and a route removal.

## Out of scope

- The claw-market repo's own landing-page claims ("240+ builders", "Built on x402").
- B3 leftovers: `/contact`, README, "Comprehensive" headings, "✕", card label sizes, dead accent tokens.
- Merging SwitchFi PR #19 (Enrique).

## Verification

`npx tsc --noEmit`; `npm run build` (no `/claw-market-docs` route); Playwright on the local build: each page's text (fully scrolled, case-insensitive, plus hrefs) must not contain "License:", "Base Network", "verified on Base", "atomically", "Atomic", "Tamper", "CLOB engine", "Price-time priority", "Solana Programs", "On-chain escrow", "Market Order", "Trustless", "Rollback", "Refund on failure", "NLP", "AI Platform", "agent infrastructure", "AWS RDS", "depreciation", "/repay/batch", "approved", "Real-time price feeds", "Live price impact", "Deadline configuration", "Optimistic UI"; must contain the Lenda routes and LTV values, "Base Sepolia" on Tollgate, "Fail-fast" on Ledgerling; `/claw-market-docs/` returns 404; the AI & AGENTS tab lists exactly three projects.
