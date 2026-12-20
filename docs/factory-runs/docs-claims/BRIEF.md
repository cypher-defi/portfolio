# Brief: docs claims, run B2a — Blockchain lab pages

Three read-only audits (2026-12-20) checked every factual claim on the docs pages against fresh clones of their repos. For the seven Blockchain lab pages they found 59 contradicted, 73 weak and 7 unverifiable claims. This run corrects them so each page says only what its repo shows, in the same technical voice.

The specification is the evidence tables, row by row:
- `evidence/claims-1.md` — Meridian Finance, LendCore Protocol, SwapHub DEX, VaultForge, NFT Marketplace
- `evidence/claims-2.md`, sections 1–2 — MEV Liquidation Engine, Onchain Risk Monitor

Decisions (Enrique, 2026-12-20): the agents' "proposed fix" column is the wording standard; every "License: MIT" badge is removed; claims stay technical; nothing new is claimed that the tables did not verify.

## Acceptance criteria

**AC-001 — Every contradicted claim is corrected** (MUST)
Given each CONTRADICTED row in the evidence tables for the seven pages,
then the page no longer makes that claim: the text is replaced with the row's proposed fix (wording may be tightened, the meaning may not be widened), or removed where the fix says "remove".

**AC-002 — Every weak claim is corrected** (MUST)
Given each WEAK row for the seven pages,
then the same rule applies; for rows that offer "add a LICENSE file or remove", the badge is removed (decision above).

**AC-003 — Unverifiable claims are removed** (MUST)
Given each UNVERIFIABLE row ("100% pass rate", "100% coverage of critical paths", "verified" on Etherscan, "Complete NatSpec documentation throughout", "Comprehensive error handling", "State Consistency checks", "Reward distribution safety"),
then the claim is removed or replaced by a measured statement from the same table (e.g. a test count).

**AC-004 — Numbers are the measured ones** (MUST)
Given the test tables and counts on these pages,
then they use the counted numbers (Meridian 119 total / Integration 12 / access-control 28; LendCore 160; SwapHub 8 split 3/4/1; VaultForge per suite 25/29/48/13 = 115; NFT 23 / 42 / 15 and 139 total; MEV 157 total with per-area 13/18+6/11/24/16/11 and CLI 20), LendCore's rate range is "2%–17.2% APR", VaultForge's tiers are "no lock / 30 / 90 / 180 days at 0/2/5/8%", MEV's archetypes are six with the bot table rows from claims-2.md.

**AC-005 — LendCore addresses are the live deployment** (MUST)
Given LendCore's address section,
then MarketV1 proxy, Vault, PriceOracle (not "OracleRouter"), IRM, MarketTimelock and the three mock tokens show the addresses listed in claims-1.md (taken from the repo's `frontend/src/lib/addresses.ts`), each verified against that file in the fresh clone before commit.

**AC-006 — Names match the cards** (MUST)
Given the page headers and nav names,
then they read "Meridian Finance", "LendCore Protocol" and "MEV Liquidation Engine" (were "Meridian Vault", "LendCore", "MEV Liquidation").

**AC-007 — Home cards agree with the pages** (MUST)
Given the home-page cards for the seven projects,
then Meridian tests read `119`, LendCore tests `160`, MEV bot types `6`, and no card description, tag or value repeats a claim corrected under AC-001–AC-004 (e.g. LendCore's "UUPS upgradeable contracts, multi-sig Timelock governance" becomes the corrected wording);
and each changed card description is also updated in that route's `layout.tsx` metadata.

**AC-008 — No licence badges** (MUST)
Given the seven pages, then no "License: MIT" (or other licence) tag remains.

**AC-009 — Nothing new is claimed** (MUST)
Given the "not claimed on the page" notes in the tables (SwapHub deploy records on chain 42161, VaultForge's Sepolia deployment note),
then they are not added; card statuses stay as set in run C.

Amendment (2026-12-20, during the build): claims-1.md's proposed "PriceOracle" address (0xf0a4…3843) is the OracleRouter in the repo's `addresses.ts` (`oracleRouter`, line 21). The page uses the real PriceOracle, `oracle` 0x02dC7cA9865cDbE9D2930A9D50A79fe31BB4377E (line 20). The OracleRouter contract exists (`src/core/OracleRouter.sol`), so its feature heading stays and "OracleRouter" is dropped from the removed-phrase list. The MEV test table uses the counted Safe Mode 22 and Backtesting 16 from claims-2.md's row 96, so the rows sum to the stated 157.

## Existing behaviour relied on

- Each page's claims and line numbers as listed in the evidence tables (pages unchanged since the audit; run B1 changed only class names and hover props, not copy) — src/app/meridian-finance-docs/page.tsx:31
- Card values for these projects: Meridian tests "117", LendCore tests "91+", MEV bot types "10" — src/components/sections/WorkSection.tsx:271, src/components/sections/WorkSection.tsx:297, src/components/sections/WorkSection.tsx:423
- Docs route metadata descriptions are copied from the card descriptions — src/app/lendcore-protocol-docs/layout.tsx:5

## Inputs

Not required: copy changes only.

## Out of scope

- AI & Agents and Web Apps pages, and removing Claw Market (run B2b).
- Status changes (e.g. SwapHub's chain-42161 deploy records) and any new claim.
- The SwitchFi API-key change (separate, in the SwitchFi repo).

## Verification

`npx tsc --noEmit`; `npm run build`; for each page, the rendered text (Playwright, fully scrolled) must not contain these removed phrases: "Meridian Vault", "production-grade reliability", "Intelligent routing", "impermanent loss mitigation", "Deadline Validation", "Oracle manipulation", "2%–60%", "Tier 4", "Commission tracking", "Buyout", "Conservative", "Ten Bot Archetypes", "MEV-Share", "subgraph", "Digest mode", "Health factor polling", "License: MIT", "100% coverage", "100% pass rate", "0xC223", "0x4949"; and must contain the measured counts from AC-004; each LendCore address checked against the clone's `frontend/src/lib/addresses.ts`.
