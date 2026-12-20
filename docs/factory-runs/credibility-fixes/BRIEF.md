# Brief: credibility fixes, run C

A GitHub inventory on 2026-12-20 (both accounts, `Enricrypto` and `cypher-defi`, private repos included, every live link checked) found claims on the home page that a client could disprove in minutes. This run makes every number, status, link and technology on the home page match the evidence. Positioning, hero and contact copy are run D; the docs pages are run B.

Decisions (Enrique, 2026-12-20): remove Token Launchpad, RWA Stablecoin and ArbWave; no testimonials, client numbers or reply-time promises; claims stay technical; drop "Tests Written".

## Acceptance criteria

**AC-001 — Stats are measured, technical and current** (MUST)
Given the stats bar,
then it shows exactly three items: `3` "Client products live", `17` "Apps deployed", `2022` "Shipping since";
and "Tests Written", "Production Projects", "Years Building" and "Cloud Platforms" are gone, and the grid lays three items out evenly (three columns from `md`, the third item centred under two on mobile).

**AC-002 — Unbacked projects are removed** (MUST)
Given the Work section,
then the Token Launchpad, RWA Stablecoin and ArbWave cards are gone, and their pages `/token-launchpad-docs`, `/rwa-stablecoin-docs` and `/arbwave-docs` are deleted (the build no longer lists them).

**AC-003 — No link to a repo a visitor cannot open** (MUST)
Given the Rebroker, River Labs, Weigsding and Washdog cards (private repos; Washdog's link points to a repo that does not exist),
then they render no GitHub button, and instead show a muted text label "Private client code" in the card's action row;
and every remaining GitHub link points to a public repo under `github.com/Enricrypto/`.

**AC-004 — Status labels say what is true** (MUST)
Given the STATUS value on each card,
then: `LIVE` for River Labs, Lenda Finance, Weigsding, Washdog and Yield Guard Bot; `TESTNET` for LendCore (was "SEPOLIA LIVE"), NFT Marketplace, Tollgate and Onchain Risk Monitor; `BUILT & TESTED` for Meridian Finance, SwapHub DEX and VaultForge; `DEMO` for SwitchFi; `RESEARCH` for MEV Liquidation Engine; `IN PROGRESS` for Rebroker; `DEVELOPMENT` for Solana Predictions SDK, Claw Market and Ledgerling;
and the word "PRODUCTION" appears on no card.

**AC-005 — Numbers on cards match the repos** (MUST)
Given the card metadata,
then NFT Marketplace tests read `139` (was "140+"), LendCore contracts read `13` (was 5), VaultForge contracts read `3` (was 6), and MEV Liquidation Engine says "6 bot archetypes" (was 10).

**AC-006 — Descriptions match what was built** (MUST)
Given the card descriptions and tags,
then Meridian describes an ERC20Votes token "for future governance" instead of "on-chain governance";
VaultForge's tag reads "ERC-4626-style" instead of "EIP-4626";
River Labs is described as the website of an AI consultancy (diagnostics, custom systems, AI training), with type `AI CONSULTANCY` and no "AI Agents" tag;
Claw Market shows ERC-4337 as planned (`ERC-4337 · PLANNED`) and has no "ERC-4337" tag;
Washdog lists `Nodemailer` without "Vercel KV" (value and tag);
and Lenda Finance lists `PostgreSQL` without "AWS RDS" (value and tag).

**AC-007 — Only evidenced technologies** (MUST)
Given the Expertise section and the tech-stack marquee,
then "Rust", "Anchor", "AWS", "Slither" and "ERC-4337" appear in neither (descriptions, tags or marquee items);
and the Full Stack description names the deploy platforms that are evidenced (Vercel and Railway) instead of "AWS cloud infrastructure".

**AC-008 — Unused live demo is linked** (SHOULD)
Given the Onchain Risk Monitor card,
then it has a live link to `https://onchain-risk-monitor.vercel.app/`.

**AC-009 — Dead data removed** (SHOULD)
Given `ProjectMetadata.status`, which no component renders and which contradicts the visible STATUS on LendCore and Onchain Risk Monitor,
then the field is removed from the interface and every project; `tsc --noEmit` and `next build` pass.

## Existing behaviour relied on

- Stats come from `STATS` in the home page and render as one grid item each — src/app/page.tsx:19, src/components/sections/StatsSection.tsx:14
- The stats grid is `grid-cols-2 md:grid-cols-4` — src/components/sections/StatsSection.tsx:14
- `ProjectMetadata.status` is typed but never rendered; the card shows `label1/value1` as STATUS — src/components/sections/WorkSection.tsx:71, src/components/sections/WorkSection.tsx:186
- Every card renders a GitHub button from the required `github` prop — src/components/sections/WorkSection.tsx:134
- Meridian description says "on-chain governance" — src/components/sections/WorkSection.tsx:257
- LendCore contracts value is 5 — src/components/sections/WorkSection.tsx:294
- VaultForge contracts 6 and tag "EIP-4626" — src/components/sections/WorkSection.tsx:346, src/components/sections/WorkSection.tsx:354
- NFT Marketplace tests "140+" — src/components/sections/WorkSection.tsx:373
- ArbWave card (168 tests, risk engine) — src/components/sections/WorkSection.tsx:384
- Token Launchpad and RWA Stablecoin link to `https://github.com` — src/components/sections/WorkSection.tsx:412, src/components/sections/WorkSection.tsx:437
- MEV description says "10 bot archetypes" — src/components/sections/WorkSection.tsx:490
- Claw Market shows ERC-4337 as its standard and tag — src/components/sections/WorkSection.tsx:607, src/components/sections/WorkSection.tsx:615
- Rebroker, River Labs, Weigsding and Washdog link to `Enricrypto/rebroker-app`, `river-labs`, `weigsding-web`, `washdog-website` — src/components/sections/WorkSection.tsx:655, src/components/sections/WorkSection.tsx:684, src/components/sections/WorkSection.tsx:765, src/components/sections/WorkSection.tsx:793
- River Labs is described as "AI-powered platform for autonomous agent infrastructure" — src/components/sections/WorkSection.tsx:683
- Lenda lists "PostgreSQL / AWS RDS" and an "AWS RDS" tag — src/components/sections/WorkSection.tsx:721, src/components/sections/WorkSection.tsx:731
- Washdog lists "Vercel KV · Nodemailer" and a "Vercel KV" tag — src/components/sections/WorkSection.tsx:806, src/components/sections/WorkSection.tsx:812
- Expertise mentions AWS, Slither, Rust and ERC-4337 — src/components/sections/ExpertiseSection.tsx:50, src/components/sections/ExpertiseSection.tsx:59, src/components/sections/ExpertiseSection.tsx:66, src/components/sections/ExpertiseSection.tsx:74
- The marquee lists Rust, AWS and Anchor — src/components/sections/TechStackSection.tsx:11, src/components/sections/TechStackSection.tsx:24, src/components/sections/TechStackSection.tsx:50
- Evidence (GitHub inventory, 2026-12-20): Rebroker, River Labs, Weigsding private; Washdog's repo is `cypher-defi/washdog-website` (private); 0 bytes of Rust in 95 own repos; no Slither config; AWS only in one README; ERC-4337 only in Claw Market's README; Washdog's package.json has no KV/Redis dependency; NFT 139 tests; LendCore 13 contracts in `src/` (excluding interfaces and libraries); VaultForge 3 core contracts, "ERC4626-inspired"; MEV 6 archetypes; Meridian ERC20Votes "for future governance", no Governor; Tollgate and NFT Marketplace testnet only; SwitchFi uses mock price data; 17 deployed URLs answer 2xx; first code commit 2022-09-19; live and responding: washdog.cl, weigsding-investments.com, riverlabs-ai.com, lenda-finance.vercel.app, yield-guard-bot.streamlit.app, onchain-risk-monitor.vercel.app.

## Inputs

Not required: no new external input.

## Out of scope

- Hero, contact copy, section order, brand name (run D).
- Claims inside the docs pages, titles, hover and accents of the docs pages (run B; it will also re-check each remaining docs page against this evidence).
- The `glow` colour prop on projects (only toggles the neutral hover since run A).

## Verification

`npx tsc --noEmit`; `npm run build` (route list without the three deleted docs pages); `curl` of the built home page for every AC string (present and absent); Playwright render of each Work tab at 1440 and 390 px; a link check that every remaining GitHub link returns 200 without login (`curl -s -o /dev/null -w "%{http_code}"`).
