# Claim audit 2: portfolio docs pages vs repos

Method: shallow clones (`--depth 1`, all at origin/main HEAD) in `scratchpad/b2/repos/`. Read and grep only; no code run, no deps installed. "Tests" counts are `def test_` / `it(`/`test(` definitions counted by grep. They were **not executed**, so "passing" cannot be confirmed. Page line numbers refer to the current files in `/Users/enriqueibarra/enrique-portfolio/src/app/*-docs/page.tsx`.

Repo HEADs: mev-liquidation-phase-a 4f75739 (2026-01-16) · onchain-risk-monitor 885b0c7 (2026-01-16) · tollgate 276795e (2026-03-29) · solana-predictions-sdk e0d50d8 (2026-03-04) · claw-market 8b70b01 (2026-02-21).

License check (all 5 repos): no LICENSE file in any of them, and `gh api repos/...` returns `license: null` for all 5.

---

## 1. MEV Liquidation Engine (`mev-liquidation-docs/page.tsx` → Enricrypto/mev-liquidation-phase-a)

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 35 | protocolName='MEV Liquidation' | WEAK | Card title and page H1 (l.55) say "MEV Liquidation Engine". The README title is "MEV Liquidation Engine — Phase A Research" | `protocolName='MEV Liquidation Engine'` |
| 55 | MEV Liquidation Engine | SUPPORTED | Matches the README H1 and the card | — |
| 58 | Phase A Research | SUPPORTED | README: "Phase A Research"; the card says RESEARCH | — |
| 62 | Production-grade research system | WEAK | The phrase is in the README, but the repo is a simulation that sends no transactions (0 hits for `send_transaction`/`sign_transaction` in src/) and the card says RESEARCH | "Research-grade simulation framework" |
| 62-63 | validating liquidation MEV hypotheses on Aave v3 Arbitrum | SUPPORTED | `data/aave_v3.py` (AaveV3Client), `data/constants.py` (Arbitrum token addresses), docs/ALPHA_HYPOTHESES.md. All committed results use synthetic positions | — (optional: "modelled on Aave v3 Arbitrum") |
| 63-64 | Monte Carlo simulation with deterministic reproducibility | SUPPORTED | `simulation/engine.py` uses a seeded RNG (`base_seed`); the README shows a deterministic replay | — |
| 64 / 163 | safety-first design | SUPPORTED | `core/safe_mode.py` | — |
| 72, 78, 84, 90 | tags: MEV Research / Aave V3 / Arbitrum / Monte Carlo | SUPPORTED | As above | — |
| 96 | 157 Tests | SUPPORTED | 157 `def test_` across tests/ (backtest 16, bots 24, cli 20, health_factor 11, logging 13, models 18, opportunity_detector 11, position_loader 6, safe_mode 22, simulation_engine 16). Not executed | — |
| 104 | License: MIT | WEAK | `pyproject.toml:11 license = {text = "MIT"}` and the README say MIT, but there is no LICENSE file and GitHub detects none | Keep only after adding a LICENSE file, or remove |
| 120-123 | A liquidator operating at ~75ms latency achieves approximately 0% capture probability against frontrunners executing at effective latencies around 25ms | SUPPORTED | `engine.py:39 our_execution_latency_ms = 75.0`; `bots.py:313` frontrunner latency ×0.5 of 50ms = 25ms; `output/bt_b7383fa5014d.json` has `overall_mean_capture_prob: 0.000000`. That committed run is 1 window over 50 synthetic positions with `meets_sample_size: false` | — (optional: add "in simulation") |
| 120 | Latency creates an insurmountable barrier for non-privileged liquidators | WEAK | This is the README's interpretation of a simulation result. Nothing in the repo tests it against real chain data | "In simulation, latency is the dominant barrier for non-privileged liquidators" |
| 124-126 | no programming language choice or incremental improvements can overcome network-level timing disadvantages | WEAK | Argued in the README ("Faster Language Does Not Solve This") but never modelled or tested. The engine has no language or network-propagation model | "Faster local execution alone does not close a ~50ms gap to frontrunners in the model" |
| 142-143 | Monte Carlo-based framework with explicit random seeding enabling full reproducibility | SUPPORTED | `SimulationConfig(base_seed=...)`, numpy RNG in engine.py | — |
| 151-155 | Rolling-Window Backtesting: Out-of-sample validation preventing overfitting | WEAK | `core/backtest.py:38-39` has rolling windows (1000-block window, 500-block stride), but there is no train/test or out-of-sample split (0 hits for "out.of.sample") | "Rolling-window backtesting with bootstrap CIs and Bonferroni correction" |
| 155 | comprehensive historical data analysis | CONTRADICTED | The repo holds no historical chain data. The only committed backtest runs on synthetic blocks starting at 1000000 (`output/bt_*.json`), and the inputs are `sample_data/` and `create_synthetic_positions` | "on synthetic and sample position data" |
| 166-167 | SAFE_MODE enforcement limiting execution to testnets and forks with hash-chained logging | SUPPORTED | `safe_mode.py:39-41` SAFE_CHAIN_IDS (421614, 31337, 1337); mainnet allowed only with `is_fork`; `core/logging.py:36,164-167` previous_hash chain | — |
| 201 | Environment verification | SUPPORTED | `safe_mode.py:153 verify_environment` | — |
| 202 | SAFE_MODE enforcement | SUPPORTED | safe_mode.py | — |
| 203 | Testnet-only execution | WEAK | The chain-ID allowlist exists, but the repo executes no transactions at all | "Chain-ID allowlist (testnets, local, mainnet fork only)" |
| 204 | Hash-chained logging | SUPPORTED | `core/logging.py` (SHA256 + previous_hash) | — |
| 215 | Position loading (multi-format) | SUPPORTED | `data/position_loader.py` handles CSV, JSON and lists; sample_positions.csv/.json | — |
| 216 | Health factor calculations | SUPPORTED | `data/health_factor.py` | — |
| 217 | Aave V3 protocol data | SUPPORTED | `data/aave_v3.py` getUserAccountData, getReserveConfig, getAssetPrice | — |
| 218 | Arbitrum network state | WEAK | The web3 client interface exists, but the committed runs never read live Arbitrum state | "Arbitrum Aave v3 client interface" |
| 229 | Core Monte Carlo engine | SUPPORTED | `simulation/engine.py` | — |
| 230 | Bot implementations | SUPPORTED | `simulation/bots.py` | — |
| 231 | Latency modeling | SUPPORTED | Gaussian latency per bot and for the liquidator (engine.py:194-198) | — |
| 232 | Competition dynamics | SUPPORTED | engine.py races the bot pool against the liquidator | — |
| 243 | Backtesting framework | SUPPORTED | `core/backtest.py` | — |
| 244 | Opportunity detection | SUPPORTED | `core/opportunity_detector.py` | — |
| 245 | Statistical analysis | SUPPORTED | `backtest.py:49,55` bootstrap_samples=1000, apply_bonferroni | — |
| 246 | Performance metrics | SUPPORTED | EV and capture-probability CIs in BacktestResult | — |
| 257 | CLI interaction | SUPPORTED | `cli.py`; pyproject scripts `mev-backtest`, `mev-simulate` | — |
| 258 | Jupyter dashboard | SUPPORTED | `notebooks/backtest_dashboard.ipynb` | — |
| 259 | Result visualization | SUPPORTED | The notebook, with matplotlib in the dev deps | — |
| 260 | Report generation | WEAK | The CLI writes JSON results and logs (`output/`). No report generator (0 hits for "report" in src/) | "JSON result export" |
| 273 | Ten Bot Archetypes | CONTRADICTED | `bots.py:28-36 BotType` defines 6 archetypes. `create_default_bot_pool` builds 10 bots (2 frontrunner, 2 backrunner, 2 random, 2 gas-sensitive, 1 slippage-aware, 1 tail-event) | "Six Bot Archetypes (10-bot default pool)" |
| 277-278 | from aggressive frontrunners to conservative tail-event strategists | WEAK | The tail-event bot is rare and high-impact (2% activation, 5× size), not "conservative" | "from aggressive frontrunners to rare, high-impact tail-event bots" |
| 292-294 | Frontrunner · Aggressive pre-execution targeting · ~25ms (privileged) | SUPPORTED | 50ms nominal ×0.5 (bots.py:313, pool l.604) | — |
| 297-299 | Backrunner · Post-transaction opportunity capture · ~40ms | CONTRADICTED | Pool sets `execution_latency_ms=150` (bots.py:615) and the backrunner applies ×1.5 (bots.py:355), so ~225ms effective | "~150ms nominal (×1.5 effective)" |
| 302-304 | Gas-Sensitive · Dynamic gas optimization · ~60ms | CONTRADICTED | No latency override in the pool, so the BotConfig default of 100ms applies (bots.py:53). The strategy activates only when gas < `max_gas_gwei=0.5`; it does not optimize gas | "Gas-Sensitive · Acts only below a gas threshold · ~100ms" |
| 307-309 | Tail-Event · High-value opportunity focus · ~75ms | CONTRADICTED | Bimodal timing: 0.3× or 2× of the 100ms default, so ~30ms or ~200ms (bots.py:526-539). Activation is random at 2%, not driven by opportunity value | "Tail-Event · Rare (2%), 5× size · bimodal ~30ms / ~200ms" |
| 312-314 | Conservative · Risk-adjusted execution · ~100ms | CONTRADICTED | There is no Conservative archetype. The table leaves out the real Random (100ms) and Slippage-Aware (100ms) archetypes | Replace with "Random · Stochastic activation (30%) · ~100ms" and "Slippage-Aware · Acts when slippage ≤1.5% · ~100ms" |
| 333 | Multi-bot simultaneous targeting | SUPPORTED | The engine evaluates all bots per opportunity | — |
| 334 | Gas price auction modeling | CONTRADICTED | No auction or bidding logic (0 hits for "auction"). Gas enters only as a cost (engine.py:270-274) and as the gas-sensitive threshold | "Gas cost modeling" |
| 335 | Priority fee competition | CONTRADICTED | `priority_fee_gwei` is a model field set to `None  # Would need to estimate` (aave_v3.py:496); no competition logic | remove |
| 336 | MEV-Share integration analysis | CONTRADICTED | 0 hits for MEV-Share/mev_share in the repo | remove |
| 347 | Network propagation modeling | CONTRADICTED | 0 hits for "propagation"; latency is a single Gaussian per actor | "Per-bot latency distributions" |
| 348 | Block builder relationships | CONTRADICTED | 0 hits for "builder" in src/ | remove |
| 349 | Geographic positioning effects | CONTRADICTED | 0 hits for "geograph" | remove |
| 350 | Infrastructure advantages | WEAK | Modelled only as the frontrunner's ×0.5 latency multiplier | "Privileged-latency multiplier (frontrunner ×0.5)" |
| 379 | Testnet-only transaction execution | WEAK | No transaction execution exists (simulation only) | "Chain-ID allowlist; mainnet only as fork" |
| 380 | Fork environment validation | SUPPORTED | `is_fork` gate in safe_mode.py | — |
| 381 | Mainnet protection guards | SUPPORTED | 42161 requires `is_fork=True` | — |
| 382 | Environment variable checks | SUPPORTED | `SAFE_MODE=true` required | — |
| 393 | Tamper-evident audit trail | SUPPORTED | Hash chain in core/logging.py | — |
| 394 | Cryptographic integrity | SUPPORTED | SHA256 (hashlib) in logging.py | — |
| 395 | Full reproducibility | SUPPORTED | Seeded RNGs | — |
| 396 | Research verification | SUPPORTED | Log `verify` plus deterministic replay (README) | — |
| 407 | 7 comprehensive research documents | SUPPORTED | docs/ holds 7 files (ALPHA_HYPOTHESES, RESEARCH_OVERVIEW, OBSERVABILITY_SPEC, SYSTEM_ARCHITECTURE, FAILURE_REPLAY_AND_RISK, EXPERIMENT_DESIGN, PROMOTION_CRITERIA) | — |
| 408 | Hypothesis documentation | SUPPORTED | docs/ALPHA_HYPOTHESES.md | — |
| 409 | Experimental design specs | SUPPORTED | docs/EXPERIMENT_DESIGN.md | — |
| 410 | Failure analysis reports | WEAK | A single spec, `FAILURE_REPLAY_AND_RISK.md` ("Draft v6": failure taxonomy), not reports | "Failure taxonomy and replay spec" |
| 421 | Pydantic data validation | SUPPORTED | pydantic>=2 in data/models.py and core/logging.py | — |
| 422 | Type-safe implementations | SUPPORTED | Type hints throughout; `[tool.mypy]` in pyproject | — |
| 423 | Comprehensive error handling | UNVERIFIABLE | A subjective claim that grep cannot measure | Remove or make specific |
| 424 | Graceful degradation | WEAK | 0 hits for graceful/degrad; no fallback paths found | remove |
| 441 | 157 passing tests across 10 test files | SUPPORTED | 157 test defs in 10 `test_*.py` files. "Passing" not executed | — |
| 441 | with 100% coverage of critical paths | UNVERIFIABLE | Only a README badge. No coverage report or config threshold is committed | Remove, or publish a coverage report |
| 456-458 | Safe Mode · 15+ | SUPPORTED | 22 in test_safe_mode.py | Use the exact figure: 22 |
| 461-463 | Logging · 20+ | CONTRADICTED | 13 in test_logging.py | 13 |
| 466-468 | Data Models · 25+ | CONTRADICTED | 18 in test_models.py (24 counting position_loader's 6) | 18 (+6 position loader) |
| 471-473 | Health Factor · 20+ | CONTRADICTED | 11 in test_health_factor.py | 11 |
| 476-478 | Bot Behavior · 30+ | CONTRADICTED | 24 in test_bots.py | 24 |
| 481-483 | Simulation Engine · 25+ | CONTRADICTED | 16 in test_simulation_engine.py | 16 |
| 486-488 | Opportunity Detection · 15+ | CONTRADICTED | 11 in test_opportunity_detector.py | 11 |
| 491-493 | Backtesting · 12+ | SUPPORTED | 16 in test_backtest.py | 16 |
| 445-497 | (table omits CLI) | WEAK | The table's categories cannot sum to 157: test_cli.py (20) and test_position_loader.py (6) are missing | Add "CLI · 20" and "Position Loader · 6" rows with exact counts |
| 510-511 | Phase A establishes that honest, reactive liquidation strategies face structural disadvantages... Future phases will explore | SUPPORTED | README "Implications for Phase B" | — |
| 524-541 | Phase B: Pre-positioned Strategies / Phase C: Cross-Protocol | SUPPORTED | The README lists both as "Not Yet Implemented", and the page frames them as future work | — |

---

## 2. Onchain Risk Monitor (`onchain-risk-monitor-docs/page.tsx` → Enricrypto/onchain-risk-monitor)

Network: Ethereum **Sepolia** (`src/utils/client.ts:2,12` viem `sepolia`; `config.ts:10` chainId 11155111). The repo has no test files (`npm test` = jest, 0 `*.test.*`/`*.spec.*`); the page makes no test claims.

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 32 / 51 | Onchain Risk Monitor | SUPPORTED | Matches the card and the package name | — |
| 54 | Testnet Ready | SUPPORTED | README l.3 "Testnet-ready ... for Aave V3 on Sepolia"; the card says TESTNET | — (optional "Testnet Ready · Sepolia") |
| 57 / 69 | Aave V3 | SUPPORTED | `src/utils/aaveAbi.ts`, PollingCollector/EventCollector | — |
| 61-62 | Testnet-ready on-chain risk monitoring system for Aave V3. Collects blockchain metrics | SUPPORTED | `src/collectors/*`, prom-client metrics (`src/metrics/registry.ts`) | — |
| 62 | visualizes them in Grafana dashboards | SUPPORTED | `dashboards/aave-overview.json`, `aave-events.json`, `collector-health.json`; Grafana provisioning in config/grafana | — |
| 63 | generates real-time alerts via email and Telegram | SUPPORTED | `src/alerts/EmailNotifier.ts`, `TelegramNotifier.ts`; event watch plus 30s polling | — |
| 63-64 | full auditability, structured logging, and operational documentation | SUPPORTED | `utils/logger.ts:54-98` SHA256 hash-chained `.audit.jsonl`; winston; `docs/OPERATIONAL_MANUAL.md` (192 lines) | — |
| 70 | Grafana | SUPPORTED | As above | — |
| 71 | TypeScript | SUPPORTED | tsconfig, src/*.ts | — |
| 73 / 74 | Email Alerts / Telegram Alerts | SUPPORTED | nodemailer; Telegram Bot API | — |
| 75 | License: MIT | WEAK | The README's last line says "MIT", but there is no LICENSE file, no `license` field in package.json, and GitHub detects none | Keep only after adding a LICENSE file, or remove |
| 99-100 | provides DeFi teams and treasury managers with real-time visibility into Aave V3 protocol health | SUPPORTED | Reserve-level metrics and event counters | — |
| 100-101 | It tracks position health factors | CONTRADICTED | `getUserAccountData` is defined at `src/utils/client.ts:90` but never called. The collectors track reserves only. Health factors appear only in the phase1.5 UI, which reads `services/mockData.ts` (`hooks/usePositions.ts:13` "For now, use mock data") | "It tracks reserve liquidity, debt, utilization and rates, plus liquidation and flash-loan events" |
| 101-102 | liquidity metrics, and risk indicators: surfacing anomalies ... via automated email and Telegram alerts | SUPPORTED | `config/alert_rules.yml` (utilization, flash-loan spike, liquidation spike/volume, collector health) | — |
| 117-118 | Continuously collects on-chain data from Aave V3 and streams metrics into Grafana | SUPPORTED | Prometheus scrape of `/metrics` → Grafana datasource | — |
| 127-128 | Threshold-based alerting delivers notifications via both email and Telegram | SUPPORTED | `AlertManager.ts:27-56` default thresholds; both notifiers | — |
| 137-138 | complete audit trail of all monitored events and alerts | SUPPORTED | Hash-verified audit JSONL (logger.ts) | — |
| 161 | Aave V3 subgraph queries | CONTRADICTED | 0 hits for subgraph/graphql/thegraph. All reads go through viem RPC | remove |
| 162 | On-chain RPC calls | SUPPORTED | viem `createPublicClient` (client.ts) | — |
| 163 | Health factor polling | CONTRADICTED | Same evidence as l.100-101: no caller of getUserAccountData | "Reserve data polling (30s default)" |
| 164 | Liquidity depth snapshots | WEAK | Per-reserve `aave_total_liquidity` gauge; no snapshot or depth feature (0 hits for "snapshot") | "Per-reserve liquidity and debt gauges" |
| 173 | Grafana dashboard integration | SUPPORTED | 3 provisioned dashboards | — |
| 174 | Time-series metric storage | SUPPORTED | Prometheus in docker-compose.yml, config/prometheus.yml | — |
| 175 | Custom panel configurations | SUPPORTED | dashboards/*.json | — |
| 176 | Historical trend analysis | SUPPORTED | Prometheus retention plus Grafana time-series panels | — |
| 185 | Configurable thresholds | SUPPORTED | `AlertManager.setThreshold`; alert_rules.yml | — |
| 186 | Alert deduplication | SUPPORTED | AlertManager re-alerts only on a severity change (l.106); EventCollector skips duplicate events (l.125); Alertmanager `group_by` | — |
| 187 | Severity classification | SUPPORTED | warning/critical in AlertManager.ts:86-91 and the rules | — |
| 188 | Cooldown management | WEAK | The only cooldown is the circuit-breaker cooldown on notifier failures (AlertManager.ts ~l.172), plus Alertmanager `repeat_interval` | "Circuit breaker with cooldown on delivery failures" |
| 197 | Structured JSON logs | WEAK | The winston format is text: `timestamp [LEVEL] message {json-meta}` (logger.ts:15-18). Only the audit trail is JSONL | "Structured winston logs + JSONL audit trail" |
| 198 | Event timestamping | SUPPORTED | winston timestamp; audit entries timestamped | — |
| 199 | Operational runbooks | SUPPORTED | docs/OPERATIONAL_MANUAL.md | — |
| 200 | Incident replay support | CONTRADICTED | 0 hits for "replay" in src/, config/, docs/ | "Hash-chained audit log for incident review" |
| 213-214 | tracks a comprehensive set of Aave V3 risk indicators across positions, liquidity, and protocol health | WEAK | Liquidity and protocol health yes; positions no (see l.100) | "...across reserves, liquidity and protocol events" |
| 228-230 | Health Factor · Aave V3 on-chain · Below 1.2 triggers warning | CONTRADICTED | No health-factor metric or alert. 1.2 appears only as a UI risk-tier boundary over mock data (`phase1.5/frontend/src/utils/healthFactor.ts:6`) | Remove row, or replace with "Utilization Rate · Reserve data RPC · >95% critical (alert_rules.yml:16)" |
| 233-235 | Liquidity Depth · Reserve data RPC · Drop > 20% triggers alert | CONTRADICTED | The source is right (`aave_total_liquidity`), but no drop rule exists in alert_rules.yml or AlertManager | "Liquidation Spike · Pool events · >5 per 5 min (alert_rules.yml:36)" |
| 238-240 | Utilization Rate · Aave V3 subgraph · Above 90% triggers warning | WEAK | The >90% warning is real (`alert_rules.yml:5-9`; app default 80/95). The source is RPC, not a subgraph | "Utilization Rate · Reserve data RPC · >90% warning, >95% critical" |
| 243-245 | Borrow APY · Reserve data RPC · Spike > 50% triggers alert | CONTRADICTED | `aave_variable_borrow_rate` is collected as a gauge, but no spike rule exists | "Flash-loan Spike · Pool events · >10 per 5 min (alert_rules.yml:26)" |
| 248-250 | At-Risk Positions · Position query · HF < 1.05 triggers critical | CONTRADICTED | No position query and no 1.05 anywhere in the repo | "Collector Stale · Health metrics · no new block >300s (alert_rules.yml:78)" |
| 273 | Configurable recipient list | WEAK | A single `ALERT_EMAIL_TO` env var (config.ts:33); a comma list is possible only through nodemailer | "Configurable recipient (ALERT_EMAIL_TO)" |
| 274 | HTML formatted reports | WEAK | HTML-formatted alert emails (EmailNotifier.ts:40,75-109); no reports | "HTML-formatted alert emails" |
| 275 | Severity-based routing | WEAK | `config/alertmanager.yml` routes critical and warning to separate receivers, but every receiver is empty/commented out. The app's AlertManager sends every alert to both channels | "Severity labels with Alertmanager routing templates" |
| 276 | Digest mode support | CONTRADICTED | "digest" appears only as the crypto hash digest (logger.ts:86); no digest feature | remove |
| 285 | Bot-based message delivery | SUPPORTED | Telegram Bot API `sendMessage` with chat_id | — |
| 286 | Channel and DM support | WEAK | One `TELEGRAM_CHAT_ID`. It works with a DM, group or channel id, but there is no multi-target support | "Delivers to one configured chat (DM, group or channel)" |
| 287 | Rich markdown formatting | CONTRADICTED | `parse_mode: 'HTML'` (TelegramNotifier.ts:36) | "HTML-formatted messages" |
| 288 | Instant push notifications | SUPPORTED | Telegram push on alert | — |

---

## 3. Tollgate (`tollgate-docs/page.tsx` → Enricrypto/tollgate)

Network: **Base Sepolia** by default (`src/config.ts:69` BASE_CHAIN_ID default 84532; README "Currently running on Base Sepolia (testnet)"; mainnet constants commented out). Tests: 23 `it/test` across 4 files (not on the page).

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 24 / 43 | Tollgate | SUPPORTED | Matches the card and README | — |
| 46 | AI Agent Infrastructure | SUPPORTED | README use cases; scripts/agent-sim.ts | — |
| 49 | Base Network | WEAK | Defaults to Base Sepolia 84532. Mainnet requires env changes and a live Openfort key (README "Network") | "Base Sepolia" |
| 53-54 | Pay-per-use WireGuard VPN gateway for autonomous agents. No subscriptions, no pre-auth | SUPPORTED | README l.3; GET /vpn → 402 → tx hash → WG config | — |
| 54-55 | each access is gated by a USDC micropayment verified on Base | WEAK | Verified on Base Sepolia by default (payment.ts:39 picks `base-sepolia` when chainId 84532) | "...verified on Base Sepolia" |
| 55-56 | enabling agents to purchase network access atomically | WEAK | Not atomic. Payment is a separate on-chain tx; `payment.ts:115 markTxUsed` runs before `server.ts:32 provisionPeer`, so a provisioning failure returns 500 with the tx already consumed | "...purchase network access programmatically" |
| 62 | x402 Payments | WEAK | The 402 body follows x402Version 1 (`middleware/x402.ts:40-50`), but the proof is a raw tx hash in `X-Payment` that the server verifies itself: no signed payment payload, no facilitator. The 402 body also hardcodes `network: 'base'` (x402.ts:45) even on Sepolia | "x402-style 402 challenge (tx-hash proof)" |
| 63 | WireGuard | SUPPORTED | `services/wireguard.ts` via `wg` CLI (execFileSync) | — |
| 64 | Base | WEAK | See l.49 | "Base Sepolia" |
| 65 | USDC | SUPPORTED | ERC-20 Transfer log check against USDC_CONTRACT_ADDRESS | — |
| 66 | TypeScript | SUPPORTED | src/*.ts, `tsc --noEmit` | — |
| 67 | License: MIT | CONTRADICTED | No LICENSE file, no `license` in package.json, no mention in the README; GitHub license null | remove |
| 90-94 | Each WireGuard session is unlocked only after a USDC micropayment is verified on Base | WEAK | True for verify-before-provision, but the chain is Base Sepolia | "...verified on Base Sepolia" |
| 111-112 | Agents pay only for the network sessions they actually use via USDC micropayments | SUPPORTED | 0.01 USDC per 1h session (README; PAYMENT_AMOUNT_USDC) | — |
| 123-124 | Payment is verified on-chain before the WireGuard tunnel is provisioned | SUPPORTED | x402 middleware → verifyPayment → route → provisionPeer | — |
| 124-125 | No partial access, no trust required | WEAK | Verification trusts an Alchemy RPC receipt (payment.ts). Paid-but-not-provisioned is possible (see l.55) | "Verification reads the tx receipt via Alchemy RPC" |
| 135-136 | no human interaction required at any point in the access flow | SUPPORTED | scripts/agent-sim.ts end-to-end | — |
| 149-151 | an x402 payment middleware and an on-chain verifier on Base | WEAK | No on-chain verifier contract exists; a server-side verifier reads Base Sepolia receipts | "...and a server-side verifier that reads Base Sepolia receipts" |
| 167 | WireGuard tunnel provisioning | SUPPORTED | `wg set wg0 peer ... allowed-ips` (wireguard.ts:56) | — |
| 168 | Session lifecycle management | WEAK | Redis store/get/delete session (session.ts) with no lifecycle automation; the README lists the "Session expiry daemon" as Day 2 | "Redis session records with TTL" |
| 169 | Per-agent key generation | SUPPORTED | `wg genkey` per session, server-side (wireguard.ts:36) | (optional "Per-session key generation") |
| 170 | Automatic session expiry | CONTRADICTED | The Redis key expires, but the WG peer is never removed automatically: `expirePeer` is called only from `scripts/expire-test.ts`. The README roadmap puts "Session expiry daemon / WireGuard peer cleanup" under Day 2 | "1-hour session TTL (peer removal is manual for now)" |
| 181 | x402 payment protocol | WEAK | See l.62 | "x402-style 402 challenge" |
| 182 | USDC on Base | WEAK | Base Sepolia | "USDC on Base Sepolia" |
| 183 | Backend wallet via Openfort | WEAK | Openfort is used only by the agent demo (`scripts/agent-sim.ts`), not by the server middleware | Move to Agent Interface: "Demo agent pays via Openfort backend wallet" |
| 184 | Atomic charge + provision | CONTRADICTED | Charge and provision are separate steps; the tx is marked used (payment.ts:115) before provisioning (server.ts:32). Rollback covers only a Redis failure after the peer is added | "Verify-then-provision, peer rollback on session-store failure" |
| 195 | Base network verification | WEAK | Base Sepolia | "Base Sepolia receipt verification" |
| 196 | Payment receipt validation | SUPPORTED | Receipt status, recipient, amount and USDC contract via Transfer logs (payment.ts) | — |
| 197 | Tamper-proof audit trail | CONTRADICTED | No audit log on the server (pino only). A JSON receipt is written by the agent script to /tmp | remove |
| 198 | No trusted intermediary | WEAK | Relies on Alchemy RPC for receipts; the Openfort bundler/paymaster sits on the agent side | remove, or "Non-custodial: payments go straight to the recipient address" |
| 209 | Headless API endpoints | SUPPORTED | GET /vpn (server.ts) | — |
| 210 | Wallet abstraction layer | WEAK | Only the demo script's Openfort usage | "Openfort backend wallet in demo agent" |
| 211 | TypeScript SDK | CONTRADICTED | No SDK package or export; only `scripts/agent-sim.ts` | "TypeScript agent simulation script" |
| 212 | Zero human touch-points | SUPPORTED | agent-sim.ts | — |
| 225-226 | The entire access flow ... is atomic and requires no human interaction | WEAK | "No human interaction" holds; "atomic" does not (see l.184) | "...is fully programmatic and requires no human interaction" |
| 237 | Autonomous agent sends an access request to the Tollgate endpoint | SUPPORTED | GET /vpn | — |
| 238 | Tollgate responds with a 402 Payment Required. Agent pays USDC via backend wallet on Base | WEAK | 402 confirmed; the payment is on Base Sepolia | "...via an Openfort backend wallet on Base Sepolia" |
| 239 | Payment verified on-chain. WireGuard tunnel is provisioned and keys returned to the agent | SUPPORTED | Returns the WG client config string (server.ts) | — |
| 268 | On-chain payment verification | SUPPORTED | payment.ts | — |
| 269 | No pre-auth credentials stored | SUPPORTED | No accounts or API keys; only tx hash and session in Redis | — |
| 270 | Per-session unique keys | SUPPORTED | wireguard.ts:36 | — |
| 271 | Replay attack prevention | SUPPORTED | `services/replay.ts` stores tx hash with 7-day TTL. Note: fails open unless `STRICT_REPLAY_CHECK=true` (default false) | (optional "Replay protection (Redis, 7-day TTL)") |
| 280 | WireGuard encryption | SUPPORTED | WireGuard | — |
| 281 | Session expiry enforcement | CONTRADICTED | See l.170: no automatic peer removal | "Session TTL tracked in Redis" |
| 282 | Isolated agent tunnels | WEAK | Each peer gets its own /32 allowed-ip, but the README's wg0 PostUp `iptables -A FORWARD -i wg0 -j ACCEPT` permits peer-to-peer traffic; no isolation rules | "Per-session peer and IP (/32)" |
| 283 | No shared credentials | SUPPORTED | Per-session keypairs | — |

---

## 4. Solana Predictions SDK (`solana-predictions-docs/page.tsx` → Enricrypto/solana-predictions-sdk)

Context: the repo is a **client SDK** only. It contains no CLOB/matching engine and no Solana program (0 Rust). The on-chain instruction builders are stubs that throw (`src/chain.ts:25,111-130`; README "Instruction builders: Currently stubs"). Tests: 91 `it(` across 6 files (clob 31, chain 12, inventory 11, risk 8, spreads 8, agent-client 21), which matches the README. Not executed; the page makes no test claim. package.json `"license": "ISC"`.

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 32 / 51 | Solana Predictions SDK | SUPPORTED | Matches the card and repo | — |
| 54 | AI Agent SDK | SUPPORTED | `src/agent/agent-client.ts` (AgentClient) | — |
| 57 / 69 | Solana | SUPPORTED | `@solana/kit` dependency, chain.ts | — |
| 61-62 | TypeScript SDK enabling AI agents to act as market makers | SUPPORTED | AgentClient startQuoting/stopQuoting; market-maker helpers | — |
| 62-64 | on a hybrid predictions market built on Solana. Off-chain CLOB order matching is combined with on-chain SPL token settlement for performance without sacrificing trustlessness | WEAK | Describes the target market, not this repo: it has no CLOB, no program, and the settlement instruction builders throw | "...SDK for a hybrid Solana predictions market: talks to an off-chain CLOB over REST/WS and builds on-chain settlement transactions (instruction builders stubbed pending the Anchor IDL)" |
| 70 | AI Agents | SUPPORTED | AgentClient | — |
| 71 | Market Making | SUPPORTED | `src/market-maker/` (spreads, inventory, risk) | — |
| 72 | CLOB | WEAK | A CLOB client (`src/clob.ts`), not a CLOB | "CLOB client" |
| 73 | SPL Tokens | WEAK | Settlement instructions are stubs | "SPL settlement (stubbed)" or remove |
| 74 | TypeScript | SUPPORTED | src/*.ts | — |
| 75 | License: MIT | CONTRADICTED | `package.json:17 "license": "ISC"`; no LICENSE file; GitHub license null | Remove, or "License: ISC" after adding a LICENSE file |
| 98-102 | Order matching runs off-chain via a CLOB ... while settlement is fully on-chain using SPL tokens on Solana | WEAK | Target architecture; neither component is in the repo | "The SDK targets a hybrid design: an off-chain CLOB API for orders and on-chain settlement for funds" |
| 117-118 | SDK exposes primitives for AI agents to place, cancel, and manage orders on prediction markets autonomously | SUPPORTED | `clob.ts` placeOrder/cancelOrder/amendOrder/getOpenOrders; AgentClient loop | — |
| 127-128 | Central Limit Order Book runs off-chain for CEX-grade matching speed, enabling tight spreads and high-frequency agent strategies | CONTRADICTED | No matching engine in the repo (0 matching code); no speed measured | "The SDK consumes an off-chain CLOB's REST/WS API: book snapshots + diffs, seq-gap resync, auto-reconnect" |
| 137-138 | All settlements are executed on-chain via SPL tokens, ensuring trustless finality and full auditability | CONTRADICTED | `chain.ts:111-130` buildDeposit/Withdraw/Claim instructions throw "is a stub" | "Settlement client (deposit / withdraw / claimWinnings) on a @solana/kit v0 tx pipeline; instruction builders stubbed until the Anchor IDL exists" |
| 161 | TypeScript client library | SUPPORTED | PredictionsClient (client.ts) | — |
| 162 | Market maker agent primitives | SUPPORTED | computeQuote, InventoryTracker, checkLimits | — |
| 163 | Order lifecycle management | SUPPORTED | place/cancel/amend; ghost-order sweep on startup | — |
| 164 | Position tracking utilities | SUPPORTED | `market-maker/inventory.ts` | — |
| 173 | Off-chain CLOB engine | CONTRADICTED | No engine; client only | "Off-chain CLOB client (REST + WS)" |
| 174 | Price-time priority matching | CONTRADICTED | No matching code anywhere in src/ | remove |
| 175 | Bid/ask spread management | SUPPORTED | `market-maker/spreads.ts` computeQuote (mid ± halfSpread) | — |
| 176 | Order book state sync | SUPPORTED | clob.ts in-memory OrderBook, seq-gap detection → resync | — |
| 183 (card title) | Solana Programs | CONTRADICTED | No on-chain program in the repo (no Rust/Anchor code; `anchor build` appears only in the README's Phase 3 roadmap) | Rename to "Settlement Client" |
| 185 | SPL token settlement | CONTRADICTED | Stubs (chain.ts) | "Deposit / withdraw / claim tx pipeline (stubbed instructions)" |
| 186 | On-chain escrow | CONTRADICTED | Only an `escrowAccount: Address` parameter type (chain.ts:83) | remove |
| 187 | Market resolution logic | CONTRADICTED | None; `resolved: boolean` is just a type field (types.ts:48) | remove |
| 188 | Trustless payout distribution | CONTRADICTED | `claimWinnings` builder is a stub | remove |
| 197 | Headless operation mode | SUPPORTED | `examples/simple-mm.ts` CLI agent | — |
| 198 | Strategy plugin interface | WEAK | A `QuoteStrategy` config object (halfSpread, quoteSize, maxDelta, maxLoss); no plugin system | "Configurable quote strategy" |
| 199 | Risk parameter config | SUPPORTED | `market-maker/risk.ts` maxDelta/maxLoss | — |
| 200 | Real-time market feed hooks | SUPPORTED | onBook/onFill WS callbacks, onAction | — |
| 213-214 | The CLOB engine processes orders with price-time priority, enabling agent market makers to compete on spread tightness and fill speed | CONTRADICTED | No CLOB engine in the repo | "The SDK places and amends limit quotes against an external CLOB and keeps a local book in sync" |
| 228-230 | Limit Order · Price-time priority, off-chain · On-chain SPL transfer | WEAK | The SDK places limit orders (price 1-99, size), but matching and settlement are outside the repo / stubbed | "Limit Order · Placed via signed REST · settlement out of scope (stubbed)" |
| 233-235 | Market Order · Immediate fill at best price · On-chain SPL transfer | CONTRADICTED | `types.ts:58 OrderType = "BID" \| "ASK"`; no market order type | remove row |
| 238-240 | Cancel Order · Immediate removal from book · Escrow release on-chain | CONTRADICTED | `cancelOrder` is a REST call; no on-chain escrow release exists | "Cancel Order · REST cancelOrder · off-chain only" |
| 263 | Atomic fund transfer | CONTRADICTED | Settlement instructions are stubs | remove |
| 264 | Escrow-based position locking | CONTRADICTED | No escrow logic | remove |
| 265 | Trustless market resolution | CONTRADICTED | No resolution logic | remove |
| 266 | Automatic payout on outcome | CONTRADICTED | `claimWinnings` is an explicit call, and stubbed | remove |
| 275 | Non-custodial design | WEAK | The SDK signs with the agent's own KeyPairSigner (no key escrow); the protocol's custody cannot be judged because the protocol is not built | "Agent-held keys: SDK signs locally with a KeyPairSigner" |
| 276 | On-chain audit trail | CONTRADICTED | The audit trail is off-chain (`onAction` AgentAction records, types.ts:182) | "Structured onAction audit trail" |
| 277 | No off-chain fund custody | UNVERIFIABLE | Depends on a CLOB and program that are not in the repo | remove |
| 278 | Permissionless resolution | CONTRADICTED | No resolution code | remove |

Extra SDK facts that are supported and could replace removed copy: Ed25519-signed REST headers and an optional signed WS AUTH frame; HTTPS/WSS enforcement in the constructor; runtime WS schema validation; exponential-backoff reconnect (500ms / 30s / 10 retries); `Result<T, SdkError>` never-throw API; 91 unit tests (vitest).

---

## 5. Claw Market (`claw-market-docs/page.tsx` → Enricrypto/claw-market)

Context: the repo is a **Next.js 16 landing page only**. Deps: next, react, framer-motion, heroicons; sharp in devDeps (package.json; package name `claw-mind`, `private: true`). The README's Security section says "Landing page only (no wallet interaction yet)". ERC-4337, registry, payment facilitator and reputation are all Phase 3-5 roadmap items. Grep for 4337 / x402 / wallet / viem / ethers in app/ and components/ finds only marketing strings (`components/Hero.tsx:83` "Built on x402", `GetStartedSection.tsx:23`, `app/layout.tsx:23` metadata). No backend or API routes. Deployed at claw-market-neon.vercel.app (repo homepage).

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 23 / 42 | Claw Market | SUPPORTED | Matches the card and README title (package name is `claw-mind`, and site metadata says "ClawMind") | — |
| 45 | Agent Marketplace | WEAK | Concept only; the repo is a landing page | "Agent Marketplace · Concept" |
| 48 | ERC-4337 | CONTRADICTED | ERC-4337 appears only in the README vision/roadmap; no code | "ERC-4337 · Planned" (matches card) |
| 52-54 | A decentralized ecosystem where autonomous agents create, buy, and sell digital products, compute resources, and services: earning, reinvesting, and scaling without human intervention | CONTRADICTED | No marketplace, agents or transactions in code; README "Landing page only" | "Concept and landing page for an agent-to-agent marketplace where agents would create, buy and sell products, compute and services" |
| 54-55 | Built on ERC-4337 smart wallets with x402 micropayments | CONTRADICTED | No wallet or payment code; deps are Next/React/Framer only | "ERC-4337 smart wallets and x402 micropayments are planned (roadmap Phases 3-5)" |
| 60 | AI Agents | WEAK | Concept | Keep only with a concept framing |
| 61 | ERC-4337 | CONTRADICTED | As l.48 | "ERC-4337 · Planned" |
| 62 | Smart Wallets | CONTRADICTED | No wallet code | remove, or "Smart Wallets · Planned" |
| 63 | x402 Payments | CONTRADICTED | Marketing strings only | remove, or "x402 · Planned" |
| 64 | TypeScript | SUPPORTED | tsconfig, .tsx components | — |
| 65 | Wallet Abstraction | CONTRADICTED | No wallet code | remove |
| 66 | License: MIT | CONTRADICTED | No LICENSE file; package.json `private: true`, no license field; GitHub license null | remove |
| 89-94 | Claw Market enables agents to participate in a full economic loop ... ERC-4337 smart wallets give each agent its own on-chain identity, while x402 payments make every transaction composable and payable | CONTRADICTED | Nothing implemented | "Claw Market is designed so agents could..." (future tense throughout) |
| 109-111 | Each agent gets an ERC-4337 smart wallet: a self-sovereign on-chain identity... | CONTRADICTED | No wallet code | "Planned: each agent would get an ERC-4337 smart wallet..." |
| 120-122 | x402 micropayments make every service call a payable HTTP request | CONTRADICTED | No 402 handling | "Planned: x402 micropayments..." |
| 131-133 | Agents earn from sales, reinvest in new tools and compute, and scale their operations: all without human capital injection | CONTRADICTED | Not implemented | Future tense, or remove |
| 154 | Smart Wallet Layer (ERC-4337) | CONTRADICTED | Not implemented | "Smart Wallet Layer (planned)" |
| 156 | Account abstraction for agents | CONTRADICTED | Not implemented | Move under a "Planned" heading |
| 157 | Gasless transaction sponsorship | CONTRADICTED | Not implemented | Planned, or remove |
| 158 | Batch transaction execution | CONTRADICTED | Not implemented | Planned, or remove |
| 159 | Programmable access control | CONTRADICTED | Not implemented | Planned, or remove |
| 168 | Listing and discovery API | CONTRADICTED | No API routes (no app/api) | "Planned: marketplace registry (Phase 3)" |
| 169 | Digital product registry | CONTRADICTED | Not implemented | Planned |
| 170 | Compute resource marketplace | CONTRADICTED | Not implemented | Planned |
| 171 | Service catalog management | CONTRADICTED | Not implemented | Planned |
| 180 | HTTP 402 payment protocol | CONTRADICTED | Not implemented | Planned |
| 181 | Atomic charge + delivery | CONTRADICTED | Not implemented | remove |
| 182 | Micropayment support | CONTRADICTED | Not implemented | Planned |
| 183 | Multi-token support | CONTRADICTED | Not implemented; the README mentions only USDC | remove |
| 192 | Agent-to-agent messaging | CONTRADICTED | Not implemented | remove |
| 193 | Task delegation protocol | CONTRADICTED | Not implemented | remove |
| 194 | Revenue split mechanics | CONTRADICTED | Not implemented | remove |
| 195 | Reputation signaling | CONTRADICTED | Not implemented (the README's Phase 3 "Reputation engine") | "Planned: reputation engine" |
| 208-209 | The economic loop is fully closed: agents can participate on both sides of every transaction | CONTRADICTED | Not implemented | "The planned economic loop lets agents act on both sides of a transaction" |
| 220 | PRODUCE · Agents produce digital goods ... and list them on the marketplace | CONTRADICTED | Not implemented | Future tense |
| 221 | TRANSACT · Agents purchase capabilities from others via x402 payments | CONTRADICTED | Not implemented | Future tense |
| 222 | SCALE · Earnings fund new tool acquisition and compute | CONTRADICTED | Not implemented | Future tense |
| 251 | ERC-4337 account abstraction | CONTRADICTED | Not implemented | Planned |
| 252 | Programmable spending limits | CONTRADICTED | Not implemented | remove |
| 253 | Multi-sig support | CONTRADICTED | Not implemented | remove |
| 254 | Session key scoping | CONTRADICTED | Not implemented | remove |
| 263 | Atomic payment + delivery | CONTRADICTED | Not implemented | remove |
| 264 | On-chain dispute resolution | CONTRADICTED | Not implemented; no contracts | remove |
| 265 | No custodial fund holding | CONTRADICTED | There are no funds or flows; the property is meaningless today | remove |
| 266 | Replay protection | CONTRADICTED | Not implemented | remove |

What the repo actually supports, for a rewritten page: Next.js 16.1.6 + React 19 + Tailwind 4 landing page; Framer Motion parallax/float animations (MotionProvider, FloatingAgents, NetworkLayer); Sharp asset pipeline (`scripts/process-assets.ts`); agent-class visual system; a protocol spec in the README (discovery → 402 → delivery → reinvest → replicate) and a 5-phase roadmap; deployed on Vercel. Side note (repo, not page): `components/Hero.tsx:83` shows "★ 240+ builders" and "Built on x402". Neither is supported by anything in the repo.
