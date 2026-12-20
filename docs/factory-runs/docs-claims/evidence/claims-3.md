# Claim audit: portfolio docs pages (read-only)

Date: 2026-12-20. Repos shallow-cloned to `scratchpad/b2/repos/`. Local HEADs matched the remote HEADs at audit time: ledgerling d4149ab, river-labs 203b8f0, lenda_finance 12cffd2, SwitchFi 19be61d. No repo code was run and nothing was installed. Live pages were fetched once with `curl -sL` (no forms, no logins). Page line numbers refer to the current files in `enrique-portfolio/src/app/*-docs/page.tsx`.
Verdicts: S = SUPPORTED, W = WEAK, C = CONTRADICTED, U = UNVERIFIABLE.

---

## 1. Ledgerling (`ledgerling-docs/page.tsx`, Enricrypto/ledgerling, public)

Counts: S 18, W 17, C 9, U 0 (44 rows)

Key facts: `src/orchestrator/orchestrator.ts` `executeSteps()` runs steps one after another and stops at the first failure. Its own doc comment says "x402 payments are per-request and non-reversible; the UX message makes this clear so the user is never silently charged for partial work." Grep for `rollback|refund|revert` returns 0 hits. The classifier (`src/classifier/classifier.ts`) scores phrases and keywords (PHRASE_SCORE=3, KEYWORD_SCORE=1, MATCH_THRESHOLD=2) and calls no model. package.json has `"license": "ISC"`, the repo has no LICENSE file and GitHub reports no license. The README titles the product "Alma"; the code (FALLBACK_MESSAGE, uxSummary) says "Ledgerling".

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 23, 42 | "Ledgerling" (display name) | S | Repo + package.json name `ledgerling`; classifier.ts FALLBACK_MESSAGE "Ledgerling currently supports"; matches card title (README brands it "Alma") | none |
| 45 | "x402 Orchestration" | S | deps @x402/fetch, @x402/evm, @x402/express; executeSteps() | none |
| 48, 63 | "TypeScript" | S | all src is .ts; tsconfig.json | none |
| 52 | "Orchestration engine for x402 micropayments." | S | README "paying small per-request fees automatically via x402"; $0.001–$0.05 per call | none |
| 52-53 | "classifies natural-language requests into paid service calls" | S | classifyRequest() maps text → TaskStep[] against 17-service registry | none |
| 53-54 | "estimates costs before charging" | S | estimateExecution() "No HTTP payment is issued" | none |
| 54-55 | "executes them atomically: users are never silently charged for partial work" | W | Execution is sequential and fail-fast, not atomic; the "not silently" part is true (chargeNotice reports prior charges) | "executes them in order and stops at the first failure, reporting exactly what was already charged: users are never silently charged." |
| 62 | tag "NLP Classification" | W | Rule-based phrase/keyword scoring, no NLP model or LLM call | "Intent Classification" |
| 61 | tag "Micropayments" | S | registry estimatedCost $0.001–$0.05 | none |
| 64 | tag "Atomic Execution" | W | Fail-fast sequential execution; payments non-reversible | "Fail-fast Execution" |
| 66 | tag "License: MIT" | C | package.json `"license": "ISC"`; no LICENSE file; GitHub license = none | remove (or add a LICENSE file to the repo first) |
| 89-94 | "ensures that a user is never charged for work that was not completed … only charges after successful atomic execution" | C | orchestrator.ts: each step is paid as it runs; if a later step fails, earlier steps stay charged ("x402 payments are non-reversible") | "Core guarantee: Ledgerling never charges silently. It classifies the request, maps it to paid services, shows a cost estimate for approval, then pays step by step; if a step fails it stops and reports what earlier steps cost." |
| 109-110 | "classified into structured service call graphs" | W | Output is a flat `TaskStep[]` list, not a graph | "classified into an ordered list of paid service steps" |
| 119-120 | "calculates the total cost across all service calls before execution" | S | estimatedTotalCost = sum of registry estimatedCost | none |
| 129-131 | "All service calls … execute atomically: either everything succeeds and payment is collected, or nothing is charged." | C | Same as above: earlier steps stay charged on failure | "Steps run in order and stop at the first failure; the user is told which step failed and what was already charged." |
| 154 | "Natural-language intent parsing" | W | Phrase/keyword matching plus regex extraction (URLs, 0x addresses, symbols) | "Phrase/keyword intent matching" |
| 155 | "Service call graph generation" | W | Produces a TaskStep list | "Service step list generation" |
| 156 | "Dependency resolution" | C | No dependency logic; "depend" appears only in comments about independent scoring | remove |
| 157 | "Ambiguity handling" | W | Only a match threshold (one keyword cannot route) and an out-of-scope fallback message | "Match threshold + out-of-scope fallback" |
| 166 | "Per-service cost lookup" | S | registry.get(service).estimatedCost | none |
| 167 | "Total cost aggregation" | S | reduce over stepCosts | none |
| 168 | "User confirmation gate" | S | cli.ts:174 "Proceed and authorise payment? (y/N)"; bot confirm_happy callback | none |
| 169 | "Budget cap enforcement" | W | bot.ts:197 computes `maxBudget` but runOrchestrator never reads it; only a warning above $0.10 in estimateExecution | "Cost warning above $0.10" (or remove) |
| 178 | "Atomic service call dispatch" | W | Sequential dispatch with a 30 s per-step timeout | "Sequential dispatch with per-step timeout" |
| 179 | "x402 payment issuance" | S | services/fetchWithPayment.ts wrapFetchWithPayment | none |
| 180 | "Rollback on partial failure" | C | 0 hits for rollback/refund/revert; it halts instead | "Halt on first failure" |
| 181 | "Result aggregation" | S | results[] + bot/ui/formatter.ts | none |
| 190 | "HTTP 402 protocol compliance" | S | @x402 client; Express paywall server (server/app.ts) | none |
| 191 | "Charge only on success" | W | Holds per step at best (README: service errors not charged, timeouts "Ambiguous"); fails across a multi-step request | "A failed step is not charged (timeouts excepted)" |
| 192 | "Receipt storage" | W | Settlement receipt read from response header and kept in an in-memory `Map` (bot/services/sessions.ts); not persisted | "Per-session receipt view" |
| 193 | "Refund on failure" | C | No refund code; x402 non-reversible | remove |
| 206 | "full lifecycle from natural-language input to settled payment" | S | pipeline.ts runPipeline classify → estimate → execute | none |
| 217 | "NLP engine maps the request to a set of paid service calls." | W | Rule-based classifier | "The classifier maps the request to a set of paid service calls." |
| 218 | "Total cost calculated and presented to the user before any charge." | S | estimateExecution uxSummary; CLI/bot confirm | none |
| 219 | "Services dispatched atomically via x402 micropayments." | W | Sequential, fail-fast | "Services dispatched in order, each paid via x402." |
| 220 | "Payment collected only after successful completion. Failed work triggers a rollback." | C | No rollback; each step settles as it completes | "Each step settles as it completes; on failure execution stops and the user sees what was charged." |
| 249 | "No silent charges" | S | chargeNotice in executeSteps failure path | none |
| 250 | "Pre-execution cost disclosure" | S | estimateExecution | none |
| 251 | "Atomic all-or-nothing billing" | C | Non-reversible per-step payments | "Fail-fast billing with charge disclosure" |
| 252 | "Budget cap enforcement" | W | maxBudget is set but never read (see line 169) | same fix as line 169 |
| 261 | "x402 receipt verification" | W | The client only reads the settle header to get the cost; the paywall server verifies payments through the CDP facilitator `/verify` (server/app.ts) | "Payment verification via CDP facilitator (paywall server)" |
| 262 | "Tamper-evident charge log" | C | 0 hits for tamper/hash-chain/append-only/charge log; only wallets.json is stored | remove |
| 263 | "Idempotent execution" | W | Idempotency applies to wallet creation (openfortSigner idempotencyKey, server/db.ts), not to execution | "Idempotent wallet provisioning" |
| 264 | "Replay attack prevention" | W | Only CDP JWTs scoped to method+path (server/app.ts:91 "cannot be replayed against a different endpoint") | "Endpoint-scoped facilitator JWTs" (or remove) |

Supportable content the page leaves out: Telegram bot (grammy) + CLI; Openfort TEE-managed per-user wallets; USDC on Base; 17 services in 6 capability groups; Jest suite (README says 220 tests in 6 suites; I counted about 276 `it(`/`test(` occurrences across 8 test files but did not run them). Contributors API: Enricrypto 14, rapozoantonio 4 (the commits endpoint returns 25 commits). The home card (WorkSection.tsx:541) also says "executes them atomically" and has an "NLP" tag and "PATTERN: ATOMIC"; the same fixes apply there.

---

## 2. River Labs (`river-labs-docs/page.tsx`, Enricrypto/river-labs, PRIVATE; live https://www.riverlabs-ai.com/)

Counts: S 21, W 2, C 14, U 1 (38 rows)

Key facts: the live site 308-redirects to `/pt` and is served by Vercel (`server: Vercel`, `x-vercel-cache: HIT`, `x-vercel-id: cdg1::…`). Its page title is "River Labs · Diagnóstico e Sistemas sob Medida para Empresas Tradicionais", with PT/EN/ES and the lead "Diagnóstico primeiro. Sistema depois. Capacidade que fica." Repo dependencies are only next 16.1.6, react 19, nodemailer, resend and icon libraries, with no AI or agent SDK. API routes: `app/api/{contact,diagnostic,diagnostic-free,unlock}`. Pages: `app/[lang]/{capacitacao,cases,contact,conteudo/artigos,diagnostic,privacy}` plus client pages (apia, bondinho, cataratas, matrisoja, pier-maua, trem-corcovado, wald). GitHub deployments: Production by vercel[bot] on 2026-12-01, 12-11 and 12-12.

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 24, 44 | "River Labs" (display name) | S | Live title "River Labs · …"; card title | none |
| 47 | badge "AI Platform" | C | Live site is a consultancy site (diagnóstico, sistemas sob medida, capacitação); card TYPE = AI CONSULTANCY | "AI Consultancy" |
| 50 | badge "Live" | S | HTTP 200 on /pt via Vercel | none |
| 65 | tag "Live" | S | same | none |
| 54 | "AI-powered platform for autonomous agent infrastructure and tooling." | C | No agent code; site sells consulting services | "Website for River Labs, an AI consultancy: diagnostics, custom systems and AI training." |
| 55 | "A full-stack Next.js application" | S | next 16.1.6 with 4 API routes (Nodemailer email for contact/diagnostic) | none |
| 55 | "with a production-grade interface" | W | Subjective; 1 test file (lib/escapeHtml.test.ts) | "with a responsive, multilingual (PT/EN/ES) interface" |
| 56 | "designed to help teams build, deploy, and manage AI agents at scale" | C | No such functionality | "It presents the firm's services and runs the free diagnostic and contact intake." |
| 61 | tag "Next.js" | S | package.json next 16.1.6 | none |
| 62 | tag "TailwindCSS" | S | tailwindcss ^4, @tailwindcss/postcss | none |
| 63 | tag "AI Agents" | C | No agent/LLM dependency or code | remove (or "i18n") |
| 64 | tag "TypeScript" | S | .ts/.tsx throughout | none |
| 88-91 | "River Labs provides the infrastructure layer for teams building with autonomous agents. The platform offers tooling, documentation, and deployment utilities that make agent development faster and more reliable" | C | Live copy: diagnostics, custom systems in the client's infrastructure, training | "River Labs is an AI consultancy: diagnostics, custom systems built inside the client's infrastructure, and AI training. This site presents those services in PT/EN/ES and runs the free diagnostic intake" |
| 92-100 | "available live at riverlabs-ai.com" | S | HTTP 200 | none |
| 114-117 | "Agent Infrastructure: Tools and primitives for building, deploying, and scaling autonomous agents in production environments." | C | None in repo | Replace: "Diagnostic intake: multi-step diagnostic form (lib/diagnostic-steps.ts) posted to /api/diagnostic and emailed via Nodemailer." |
| 124-127 | "Production-Grade UI: Clean, responsive Next.js interface built for developer productivity and clear information architecture." | W | Responsive yes (36 files use sm:/md:/lg:); audience is business clients, not developers | "Responsive UI: multilingual Next.js interface (app/[lang], PT/EN/ES)." |
| 136 | "Deployed and accessible at riverlabs-ai.com" | S | HTTP 200 via Vercel | none |
| 136-137 | "a fully operational platform serving real users" | U | No analytics or usage data in repo; not measurable from outside | "Deployed at riverlabs-ai.com." |
| 160 | "Next.js App Router" | S | app/ directory | none |
| 161 | "TailwindCSS styling system" | S | tailwindcss ^4 | none |
| 162 | "TypeScript throughout" | S | no .js source files in app/components/lib | none |
| 163 | "Responsive design" | S | 36 files with breakpoint classes | none |
| 172 | "Vercel deployment pipeline" | S | GitHub deployments by vercel[bot] | none |
| 173 | "Custom domain (riverlabs-ai.com)" | S | live domain served by Vercel | none |
| 174 | "Edge network delivery" | S | x-vercel-cache: HIT, x-vercel-id cdg1 (Paris edge) | none |
| 175 | "Continuous deployment" | S | Production deployments 2026-12-01/11/12 by vercel[bot] | none |
| 198 | "Agent configuration management" | C | not in repo | remove; replace with "Free diagnostic flow (/[lang]/diagnostic)" |
| 199 | "Deployment utilities" | C | not in repo | remove; replace with "Contact form → email (Nodemailer)" |
| 200 | "Monitoring integrations" | C | not in repo | remove; replace with "Case studies and articles (/[lang]/cases, /conteudo/artigos)" |
| 201 | "SDK documentation" | C | not in repo | remove; replace with "AI training page (/[lang]/capacitacao)" |
| 210 | "Clean dashboard design" | C | no dashboard route | remove; replace with "Localized routes PT/EN/ES" |
| 211 | "Documentation portal" | C | none | remove; replace with "Client proposal / market-study pages" |
| 212 | "Developer resources" | C | none | remove; replace with "SEO: sitemap.ts, robots.ts, OG image" |
| 213 | "API reference" | C | none | remove; replace with "Privacy page" |
| 233 | "Next.js — React framework with App Router" | S | as above | none |
| 234 | "TailwindCSS — Utility-first styling" | S | as above | none |
| 235 | "TypeScript — Type-safe development" | S | as above | none |
| 236 | "Vercel — Production deployment" | S | as above | none |

Note: the section headings "Agent Tooling" (196) and "Platform Interface" (208), and the AgentIcon/AIIcon choices, should go along with their bullets.

---

## 3. Lenda Finance (`lenda-finance-docs/page.tsx`, Enricrypto/lenda_finance, public; live https://lenda-finance.vercel.app/)

Counts: S 56, W 11, C 18, U 0 (85 rows)

Key facts: the page describes an older version of the backend. Current `backend/app/main.py` routes are POST /auth/register, POST /auth/login, GET /auth/me, POST /assets/preview, GET /assets, POST /assets, POST /loans/evaluate, GET /loans, POST /loans, POST /loans/{loan_id}/repay, GET /position. `rules.py` uses LTV ratios (property 0.70, crypto 0.50, car 0.60) with liquidation thresholds; LoanStatus is pending/active/repaid/rejected/liquidated. Grep for "depreciat" or "batch" in backend/app and frontend/src returns 0 hits. Live: `/` 307-redirects to `/login` (Vercel). The login page text includes "Built with FastAPI + PostgreSQL" and "Deployed on AWS" (TrustBadges.tsx:5). AWS/RDS appears only in the README and that badge; the README deploy section describes EC2 for the backend. Backend liveness was not tested (that needs login, which was out of scope). The latest commit is 2026-03-01; Vercel deployments by vercel[bot] are from 2026-03-01.

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 32, 53 | "Lenda Finance" (display name) | S | README title; card title | none |
| 56 | badge "Full Stack" | S | backend/ (FastAPI) + frontend/ (Next.js) | none |
| 59 | badge "Live on Vercel" | S | live HTTP 307 → /login 200, `server: Vercel` | none |
| 63-65 | "full-stack lending platform where users deposit real-world collateral (property, crypto, vehicles), borrow credit against it, and track their financial position" | S | ALLOWED_ASSET_TYPES {property, crypto, car}; POST /loans; GET /position | none |
| 65 | "in real time" | W | TanStack Query staleTime 30 s; no polling or websocket | drop "in real time" |
| 66 | "FastAPI backend" | S | fastapi==0.129.0 | none |
| 66 | "on PostgreSQL/AWS RDS" | W | PostgreSQL yes (psycopg2-binary, .env.example postgresql://); RDS only in README | "on PostgreSQL" |
| 66-67 | "Next.js 16 dashboard with TanStack Query and NextAuth.js" | S | next 16.1.6, @tanstack/react-query ^5.90, next-auth ^4.24 (README still says Next.js 15) | none |
| 75 | tag "FastAPI" | S | requirements.txt | none |
| 81 | tag "Next.js 16" | S | frontend/package.json | none |
| 87 | tag "TypeScript" | S | typescript ^5, .ts/.tsx | none |
| 93 | tag "PostgreSQL / AWS RDS" | W | RDS unproven (README only) | "PostgreSQL" |
| 99 | tag "TanStack Query" | S | dep | none |
| 105 | tag "NextAuth.js" | S | dep | none |
| 113 | tag "License: MIT" | C | No LICENSE file, no license in README, GitHub license = none | remove |
| 141-143 | "Each asset type carries its own depreciation rate: property 1%, crypto 5%, car 10%." | C | No depreciation anywhere; rules.py LTV ratios 0.70/0.50/0.60 | "Each asset type carries its own loan-to-value ratio: property 70%, crypto 50%, car 60%." |
| 154-155 | "Available credit equals total deposited assets minus outstanding loans." | C | service.py:213 `available_credit = max(eligible - total_debt, 0.0)`, eligible = stated_value × ltv_ratio, debt includes accrued interest | "Available credit equals LTV-weighted collateral minus outstanding debt (principal + accrued interest)." |
| 155-156 | "Users can only borrow up to their available credit." | S | risk_engine; tests/test_loan_exceeds_available_credit.py | none |
| 156 | "Default interest rate: 5%." | S | Loan.interest_rate default 0.05; simple interest p.a. | none |
| 167-169 | "Real-time dashboard tracks each user's position: collateral value, outstanding debt, available credit, and repayment history across all loans." | W | Fields exist (/position, loans page); "real-time" not true (30 s staleTime) | "The dashboard shows each user's position: …" |
| 180 | "Full loan lifecycle: pending → approved → repaid." | C | LoanStatus: pending, active, repaid, rejected, liquidated | "Loan lifecycle: pending → active → repaid (or rejected / liquidated)." |
| 180-181 | "Supports partial and full repayments" | S | POST /loans/{loan_id}/repay; README repayment waterfall (interest first) | none |
| 181-182 | "plus batch repayment across multiple loans in a single request." | C | 0 hits for "batch"; no such route | remove |
| 193-195 | "Controller (endpoints) → Service (business logic) → Repository (DB queries). Pydantic schemas enforce request/response validation" | S | main.py / service.py / repository.py / schemas.py | none (optionally add risk_engine.py, valuation_service.py) |
| 206 | "NextAuth.js v4 with Credentials provider and JWT sessions." | S | lib/auth.ts CredentialsProvider, session strategy "jwt" | none |
| 207 | "Passwords hashed with Passlib + bcrypt." | S | auth_service.py:18 CryptContext bcrypt, 10 rounds | none |
| 207-208 | "Auth-protected dashboard route group via Next.js middleware." | S | src/proxy.ts (Next 16's renamed middleware) redirects unauthenticated users to /login; live `/` → /login | none |
| 225-228 | "two independently deployable services … FastAPI REST API … Next.js 16 dashboard that consumes the API via an Axios service layer and TanStack Query" | S | separate backend/ and frontend/; lib/services/*.ts + hooks/*.ts | none |
| 244-249 | main.py / service.py / repository.py / models.py / schemas.py / rules.py roles | S | files present with those roles | none (optional: add auth_service, risk_engine, valuation_service) |
| 250 | "Alembic for database migrations" | S | backend/alembic/versions (2 migrations) | none |
| 251 | "Pytest test suite" | S | backend/tests: 9 test files, 19 test functions (not run) | none |
| 262 | "Auth-protected (dashboard) route group" | S | src/app/(dashboard)/ | none |
| 263 | "Pages: Overview, Users, Assets, Loans, Settings" | C | (dashboard) contains overview, assets, loans, settings; no Users page | "Pages: Overview, Assets, Loans, Settings" |
| 264 | "TanStack Query hooks for server state" | S | hooks/useAssets, useLoans, usePositions, useUsers | none |
| 265 | "Axios service layer for all API calls" | S | lib/api.ts + lib/services/* | none |
| 266 | "Recharts for data visualizations" | S | used in overview/loans/assets pages | none |
| 267 | "Tailwind CSS v4 + Solar icons (Iconify)" | S | tailwindcss ^4; @iconify/react; "solar:…" icon names | none |
| 268 | "Sonner toast notifications" | S | Providers.tsx | none |
| 269 | "NextAuth middleware proxy for route protection" | S | src/proxy.ts getToken | none |
| 289 | "API Framework: FastAPI" | S | | none |
| 293 | "ORM: SQLAlchemy + Alembic migrations" | S | SQLAlchemy==2.0.46, alembic | none |
| 297 | "Validation: Pydantic (request/response + settings)" | S | schemas.py; config.py BaseSettings (pydantic-settings) | none |
| 301 | "Database: PostgreSQL on AWS RDS" | W | RDS only in README | "PostgreSQL" |
| 305 | "Auth (backend): Passlib + bcrypt (password hashing)" | S | auth_service.py (also python-jose JWT) | optionally "Passlib + bcrypt, python-jose JWT" |
| 309 | "Frontend Framework: Next.js 16: App Router" | S | | none |
| 313 | "Language: TypeScript" | S | | none |
| 317 | "Styling: Tailwind CSS v4" | S | | none |
| 321 | "State Management: TanStack Query (server state)" | S | | none |
| 325 | "Auth (frontend): NextAuth.js v4: Credentials + JWT" | S | | none |
| 329 | "Charts: Recharts" | S | recharts ^3.7 | none |
| 333 | "HTTP Client: Axios" | S | axios ^1.13 | none |
| 337 | "Deployment: Vercel (frontend)" | S | vercel[bot] deployments | none |
| 354-356 | "Authentication uses a POST to /auth/login which returns a token used for protected routes." | S | main.py:48 LoginResponse; dependencies.get_current_user | none |
| 371 | "POST /auth/login — Authenticate user" | S | main.py:48 | none |
| 376 | "POST /users — Register a new user" | C | No /users routes; registration is POST /auth/register (main.py:39) | "POST /auth/register — Create account" |
| 381 | "GET /users — List all users" | C | no such route | replace with "GET /auth/me — Current user" |
| 386 | "GET /users/{user_id} — Get user by ID" | C | no such route | remove |
| 391 | "POST /assets — Deposit a new asset" | S | main.py:93 | none |
| 396 | "GET /assets — List all assets" | W | Exists but user-scoped (user_id from JWT) | "List the current user's assets" |
| 401 | "POST /borrow — Request a loan against available credit" | C | Route is POST /loans (main.py:139) | "POST /loans — Request a loan" |
| 406 | "GET /loans — List all loans" | W | user-scoped | "List the current user's loans" |
| 411 | "POST /repay/{loan_id}" | C | Route is POST /loans/{loan_id}/repay (main.py:151) | "POST /loans/{loan_id}/repay — Repay (partial or full)" |
| 416 | "POST /repay/batch — Batch repay multiple loans" | C | no such route | remove; add "POST /assets/preview — valuation dry-run" and "POST /loans/evaluate — risk-engine dry-run" |
| 421 | "GET /positions/{user_id}" | C | Route is GET /position, user from JWT (main.py:171) | "GET /position — Current user's financial position" |
| 439 | "Three core tables managed by SQLAlchemy ORM with Alembic migrations." | S | models.py users/assets/loans | none |
| 440-441 | "All relationships are enforced at the database level with foreign key constraints." | S | initial migration sa.ForeignKeyConstraint user_id→users.id (×2) | none |
| 457-460 | users: id PK, name, email unique, password_hash bcrypt | S | models.py User (id UUID string, email unique=True) | none |
| 471-475 | assets: id, user_id FK, type, value, created_at | W | Listed columns are correct, but the list leaves out appraised_value, ltv_ratio, status, description, appraised_at | add "appraised_value, ltv_ratio, status (active/locked/rejected)" |
| 486-490, 492 | loans: id, user_id FK, amount, amount_repaid, interest_rate default 5%, created_at | W | Correct, but leaves out accrued_interest, activated_at, repaid_at, ltv_at_origination, health_factor_snapshot, rejection_reason | add "accrued_interest, activated_at, repaid_at, health_factor_snapshot" |
| 491 | "status: pending \| approved \| repaid" | C | LoanStatus has no "approved" | "status: pending \| active \| repaid \| rejected \| liquidated" |
| 512 | "Allowed asset types: property, crypto, car" | S | rules.py ALLOWED_ASSET_TYPES | none |
| 516 | "Depreciation: property — 1% per period" | C | no depreciation; property LTV 70% | "LTV: property — 70% (liquidation at 85%)" |
| 520 | "Depreciation: crypto — 5% per period" | C | crypto LTV 50% | "LTV: crypto — 50% (liquidation at 65%)" |
| 524 | "Depreciation: car — 10% per period" | C | car LTV 60% | "LTV: car — 60% (liquidation at 75%)" |
| 528 | "Default interest rate: 5%" | S | interest_rate 0.05 | "5% simple interest p.a." (optional) |
| 532 | "Available credit formula: Total deposited assets − total outstanding loans" | C | service.py:213 eligible (LTV-weighted) − debt | "Σ(stated value × LTV) − outstanding debt"; add row "Health factor ≥ 1.0 (eligible collateral / debt)" |
| 536 | "Borrow limit: Users cannot borrow beyond their available credit" | S | risk engine + test | none |
| 566 | "Deployed on Vercel (auto-deploy on push)" | S | Production deployments by vercel[bot] | none |
| 568-575 | "Live at lenda-finance.vercel.app" | S | live 307 → /login 200 | none |
| 578 | "Next.js 16 App Router + Turbopack" | S | Next 16 uses Turbopack by default for dev and build (no explicit flag in package.json) | none |
| 579 | "Environment: NEXT_PUBLIC_API_URL, NEXTAUTH_URL, NEXTAUTH_SECRET" | W | Also needs API_URL (lib/auth.ts:17; README) | add API_URL |
| 590 | "FastAPI served via Uvicorn" | S | uvicorn==0.40.0; README | none |
| 591 | "PostgreSQL on AWS RDS" | W | RDS only in README; README backend deploy = EC2 | "PostgreSQL (backend on a separate host)" or "PostgreSQL" |
| 592 | "Alembic migrations for schema management" | S | | none |
| 593 | "Environment: DATABASE_URL, SECRET_KEY, FRONTEND_URL" | S | config.py Settings; .env.example (+ENVIRONMENT) | none |

Not on the page but supportable: JWT user-scoped routes, health factor, LTV-based valuation (valuation_service.py), risk-engine dry-run, repayment waterfall, demo account (README). Not measured: whether the deployed backend responds (needs login).

---

## 4. SwitchFi (`switchfi-docs/page.tsx`, Enricrypto/SwitchFi, public)

Counts: S 38, W 7, C 8, U 0 (53 rows)

Key facts: frontend only, with no contracts (.sol) or backend in the repo. Real contract writes via wagmi `useWriteContract` on Arbitrum: createPair, swapTokenForToken / multiHopSwap (BFS path in hooks/useBestPath.ts), addLiquidity, removeLiquidity, approve, mint (test tokens TKNA…). FACTORY/ROUTER addresses are in src/constants.ts; I did not check on-chain whether those contracts are deployed (no RPC calls made). Swap quotes come from on-chain reserves (constant product, utils/swap.ts). USD values come from static `mock-data/prices.json` via utils/getMockPrice.ts. No tests and no test script. RainbowKit getDefaultConfig is configured with chains [arbitrum] only. Last commit 2025-07-30.

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 24, 43 | "SwitchFi" (display name) | S | repo name, GitHub description; card title (wagmiConfig appName is still "My DEX", README titled "Uniswap V2 Model") | none |
| 46 | badge "DEX Frontend" | S | GitHub description "A decentralized exchange (DEX) frontend…" | none |
| 49 | badge "Full Stack" | C | No backend, API routes or contracts in repo | "Frontend" (or "Web3 Frontend") |
| 53 | "decentralized exchange frontend with token swaps, liquidity management" | S | SwapForm.tsx:144 swap writes; PoolListContainer add/removeLiquidity | none |
| 53-54 | "real-time on-chain interactions" | W | On-chain reads/writes yes; no polling or event subscription (0 hits watchContractEvent/refetchInterval/useBlockNumber) | "on-chain interactions on Arbitrum" |
| 54-55 | "Built with Next.js, TailwindCSS, wagmi, and viem" | S | next 15.3.5, wagmi ^2.15.6, viem ^2.31.6, tailwind.config.js | none |
| 60 | tag "Next.js" | S | | none |
| 61 | tag "TailwindCSS" | S | | none |
| 62 | tag "wagmi" | S | | none |
| 63 | tag "viem" | S | | none |
| 64 | tag "TypeScript" | S | tsconfig, .ts/.tsx | none |
| 65 | tag "DEX" | S | | none |
| 66 | tag "License: MIT" | W | README says MIT and links a LICENSE file that does not exist; package.json has no license; GitHub license = none | add a LICENSE file to the repo, or remove the tag |
| 90 | "a clean, production-grade frontend" | W | No tests, mock USD prices, placeholder appName "My DEX", Alchemy API key hardcoded in src/clients/wagmiClient.ts | "a frontend" (drop "production-grade") |
| 90-91 | "for interacting with on-chain DEX contracts" | S | FACTORY_ADDRESS / ROUTER_ADDRESS + ABIs in src/constants.ts (deployment status not checked on-chain) | none |
| 91-92 | "Users can swap tokens, add and remove liquidity, and track their positions" | S | app/swap, modals, app/pools/user, userSharePct | none |
| 92-93 | "wallet-native signing via wagmi and low-level EVM interactions via viem" | S | useWriteContract; viem parse/format utilities | none |
| 108 | "Real-time price quotes" | W | Quotes are computed from on-chain reserves (useSwapPreview/getAmountOut); USD figures come from static prices.json | "Constant-product quotes from on-chain reserves (USD values from mock prices)" |
| 108 | "with slippage tolerance, swap preview" | S | SlippageInput (default 0.5%), useSwapPreview minAmountOut | none |
| 109 | "and one-click execution via connected wallet" | W | Needs an approve tx, then the swap tx (SwapForm.tsx:175-186) | "execution via connected wallet (with ERC-20 approval step)" |
| 118 | "Add and remove liquidity to pools" | S | addLiquidity / removeLiquidity writes | none |
| 118 | "with LP token tracking" | S | PairAddress balanceLP | none |
| 119 | "share percentage display" | S | pool/[pairAddress] userSharePct | none |
| 119 | "and pool health indicators" | C | 0 hits for health; only reserves shown | "and pool reserve display" |
| 128-130 | "All actions write directly to smart contracts via viem: no intermediary, no API, pure on-chain execution." | W | No backend is true; writes go through wagmi (viem underneath) and an RPC provider | "All writes go straight from the user's wallet to the contracts via wagmi/viem; no backend server." |
| 152 | "App Router architecture" | S | app/ directory | none |
| 153 | "Server and client components" | S | app/layout.tsx and app/page.tsx have no 'use client'; 15 files are client components | none |
| 154 | "TailwindCSS design system" | S | tailwind.config.js | none |
| 155 | "Responsive layout" | S | 6 files use sm:/md:/lg: | none |
| 164 | "wagmi for wallet connection" | S | providers/Web3Provider.tsx WagmiProvider | none |
| 165 | "viem for contract calls" | S | wagmi v2 on viem; viem imports | none |
| 166 | "Multi-wallet support" | S | RainbowKit getDefaultConfig + RainbowKitProvider | none |
| 167 | "Network switching" | W | Only Arbitrum is configured; at most RainbowKit prompts to switch to it | "Arbitrum network enforcement" (or remove) |
| 176 | "Real-time price feeds" | C | Prices are static mock-data/prices.json | "Mock USD price table + on-chain reserves" |
| 177 | "Position tracking" | S | app/pools/user | none |
| 178 | "Transaction status updates" | S | useWaitForTransactionReceipt (4 uses); "Transaction Status Messages" | none |
| 179 | "Optimistic UI updates" | C | 0 hits optimistic/setQueryData/onMutate | remove |
| 188 | "ERC-20 token approval flow" | S | allowance + approve (SwapForm, PoolListContainer) | none |
| 189 | "Swap router integration" | S | swapTokenForToken / multiHopSwap on ROUTER_ADDRESS; BFS best path | none (could add "multi-hop routing") |
| 190 | "Liquidity pair management" | S | createPair (app/create-pool), add/removeLiquidity | none |
| 191 | "Event-based UI sync" | C | 0 hits watchContractEvent/useWatchContractEvent/getLogs | remove |
| 214 | "Token selector with search" | C | components/ui/TokenSelector.tsx is a dropdown with no input or filter | "Token selector dropdown" |
| 215 | "Live price impact display" | C | "price impact" appears only in a comment (utils/slippage.ts:7); no UI | remove (or "Minimum-received display" if shown) |
| 216 | "Slippage tolerance setting" | S | SlippageInput + modals/SwapSettings | none |
| 217 | "Deadline configuration" | C | 0 hits for "deadline" | remove |
| 226 | "Pool creation and joining" | S | createPair + addLiquidity | none |
| 227 | "LP token balance display" | S | balanceLP | none |
| 228 | "Share percentage calculation" | S | userSharePct | none |
| 229 | "Removal with preview" | S | removeLiquidityModal expectedAmount0/1 | none |
| 249 | "Next.js — React framework with App Router" | S | | none |
| 250 | "TailwindCSS — Utility-first styling" | S | | none |
| 251 | "wagmi — React hooks for Web3" | S | | none |
| 252 | "viem — TypeScript EVM client" | S | | none |

Security note (not a page claim): src/clients/wagmiClient.ts in this PUBLIC repo hardcodes an Alchemy Arbitrum RPC URL that includes an API key. Rotate it and move it to env. The file does not seem to be the active config (Web3Provider uses src/wagmiConfig.ts), but the key is public either way.
