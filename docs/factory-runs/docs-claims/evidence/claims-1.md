# Portfolio docs pages: claim audit (read-only)

Audit date 2026-12-20. Repos shallow-cloned to `scratchpad/b2/repos/` (HEADs: meridian 5622db6, Isolated-Lending-Market cc52764, Decentralised-Exchange 0c1c0e7, vault-forge 7759a95, nft-marketplace 92eebbd). Nothing was run or installed. Test counts = number of `function test*/testFuzz*/invariant*` declarations in compiled `*.t.sol` files (grep), not a `forge test` run, so pass/fail state is never verified. Card titles were read from `enrique-portfolio/src/components/sections/WorkSection.tsx` (lines 258-360).

Repo-wide note on "License: MIT": none of the five repos contains a LICENSE file, and the GitHub API `license` field is null for each one. Sources carry `SPDX-License-Identifier: MIT` headers, and the READMEs show an MIT badge (VaultForge and LendCore READMEs also link to a `LICENSE` file that does not exist).

---

## 1. Meridian (`src/app/meridian-finance-docs/page.tsx` → Enricrypto/meridian-finance-yield-farming)

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 31, 50 | "Meridian Vault" (protocolName and H1) | CONTRADICTED | Home card title is "Meridian Finance" (WorkSection.tsx:258). The repo uses "Meridian Protocol" (README H2) and `@author Meridian Finance` (MeridianVault.sol). | "Meridian Finance" |
| 53 | "ERC-4626 Yield Farming" | SUPPORTED | `MeridianVault is ERC4626` (OZ v5.5.0 per foundry.lock); Aave V3 strategy plus MRD rewards | none |
| 57-58 | "A comprehensive ERC-4626 compliant vault system with MRD governance token rewards and auto-compounding features." | WEAK | The vault, MRD rewards and harvest() compounding exist. The compounding applies to strategy yield, not to MRD. "Governance" is limited to an ERC20Votes token, and no Governor contract exists. | "An ERC-4626 vault system (OpenZeppelin ERC4626) with an Aave V3 strategy, harvest-based compounding of strategy yield, and MRD (ERC20Votes) rewards via a RewardsDistributor." |
| 78 | "ERC-4626" tag | SUPPORTED | MeridianVault.sol:4,39 | none |
| 90 | "ERC-20" tag | SUPPORTED | MeridianToken is ERC20/ERC20Permit/ERC20Votes (MeridianToken.sol:21) | none |
| 96 | "Governance" tag | WEAK | The only governance primitive is ERC20Votes on MRD. `grep Governor\|Timelock src` returns 0 hits. | "Votes-enabled token" (or remove) |
| 104 | "Tested With Foundry" | SUPPORTED | 7 `*.t.sol` files; `.github/workflows/test.yml` runs `forge test -vvv` | none |
| 112 | "License: MIT" | WEAK | SPDX MIT headers and README badge exist, but there is no LICENSE file and the GitHub license field is null | Keep after adding a LICENSE file to the repo; otherwise "SPDX: MIT" |
| 136-140 | "Fully compliant with the ERC-4626 standard for tokenized vaults, enabling seamless integration" | WEAK | Inherits OZ ERC4626 and overrides deposit/mint/withdraw/redeem. Preview/max tests exist (MeridianVault.t.sol:472-511). No formal compliance suite. The README overview itself says "inspired by ERC4626". | "Built on OpenZeppelin's ERC-4626 implementation; preview/max functions covered by tests." |
| 148-152 | "Auto-Compounding Rewards: Automatic reinvestment of MRD governance token rewards for exponential growth without manual intervention." | CONTRADICTED | MRD is minted to the user on `RewardsDistributor.claim()` and is never reinvested. harvest() (MeridianVault.sol:235) compounds strategy (Aave) yield only, and someone must call it. | "Harvest compounding: anyone can call harvest() to realise strategy yield into share price (10% performance fee). MRD rewards accrue separately and are claimed from the RewardsDistributor." |
| 162-164 | "Holders earn MRD tokens that grant voting rights in protocol governance and strategic decisions." | WEAK | MRD has ERC20Votes checkpoints and delegation, but no Governor or Timelock exists to vote in | "Depositors earn MRD, an ERC20Votes token with delegation and vote checkpoints, ready for future on-chain governance." |
| 194 | "ReentrancyGuard (via OpenZeppelin)" | SUPPORTED | `nonReentrant` on vault deposit/mint/withdraw/redeem/harvest/setStrategy and on distributor claim/claimAll/notify* | none |
| 197 | "CEI Pattern (Checks-Effects-Interactions)" | WEAK | Not stated anywhere in the repo. deposit() makes external calls (`_allocateToStrategy`, `rewards.notifyDepositFor`) after OZ's transfer-then-mint. Safety comes from nonReentrant, not from CEI. | Remove, or "nonReentrant on every vault and distributor entry point" |
| 200 | "Pausable functionality for emergency stops" | WEAK | No OZ Pausable. There is only a `pauseDeposits(bool)` flag (MeridianVault.sol:308), withdrawals cannot be paused, plus `emergencyWithdrawFromStrategy()` | "Owner can pause deposits and pull all funds back from the strategy." |
| 203 | "First Depositor attack mitigation" | WEAK | No dead shares and no `_decimalsOffset` override. It relies on the OZ v5 ERC4626 default virtual share/asset (offset 0). No test covers it. | "Relies on OpenZeppelin ERC4626 virtual-share accounting (no added decimals offset)." |
| 215 | "Vault inflation attacks" (attack vectors considered) | WEAK | Same as line 203: no explicit mitigation, and `grep -i "inflation\|donat" test` returns 0 | Merge with the line 203 wording, or remove |
| 216 | "Reentrancy exploits" | SUPPORTED | nonReentrant as above | none |
| 217 | "Rounding errors & precision loss" | SUPPORTED | Integration.t.sol:362 `test_DepositPrecision`; README says tests use assertApproxEqAbs/Rel | none |
| 218 | "Integer overflow/underflow" | SUPPORTED | `pragma ^0.8.30` (checked math); prb-math `mulDiv` in RewardsDistributor.sol:8 | none |
| 235 | "Over 100+ comprehensive tests" | SUPPORTED | 119 test functions (Vault 33, Strategy 19, Token 17, Factory 17, Rewards 20, Integration 12, Diagnostic 1). The README and home card say 117. | "119 Foundry tests" (drop "Over ...+") |
| 235 | "with 100% pass rate" | UNVERIFIABLE | Tests were not run. The README claims "117 passing", and CI runs forge test (CI results not checked). | Keep only if CI is green |
| 235-236 | "ensuring production-grade reliability and security" | CONTRADICTED | README Disclaimer: "It has not been formally audited... do not use with real funds in a production environment" | Remove (e.g. "...covering unit, fuzz, fork and integration scenarios.") |
| 251 | Unit Tests "75+" | SUPPORTED | 107 tests in the per-contract files | Optionally "107" |
| 256 | Integration "20+" | CONTRADICTED | test/Integration.t.sol has 12 test functions | "12" |
| 261 | Security "10+": "Reentrancy protection, edge cases" | WEAK | There is no security suite, and `grep -ri reentr test` returns 0. There are 28 `test_Revert*` access-control/validation tests. | "Access control & reverts / 28 / Unauthorized calls, zero addresses, paused deposits, fee caps" |

---

## 2. LendCore (`src/app/lendcore-protocol-docs/page.tsx` → Enricrypto/Isolated-Lending-Market)

Key finding: the Sepolia address tables (lines 505-597) are stale or wrong. The five protocol addresses come from the superseded DeployAll run of 2026-01-20 (`broadcast/DeployAll.s.sol/11155111/run-1768900981577.json`). The frontend and backend use the 2026-01-30 DeployAll run plus the 2026-02-25 DeployMarkets run (`frontend/src/lib/addresses.ts`, `vault-registry.ts`, `backend/scripts/seed-markets.ts`). The three "mock token" addresses are not tokens at all: they are a MockStrategy, a mock WBTC and a MockPriceFeed from the December 2025 mocks run. The repo README carries the same stale protocol table. `deployments/sepolia.json` is older again (2025-01-18 label, different addresses).

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 25, 48 | "LendCore" (protocolName and H1) | WEAK | The home card title is "LendCore Protocol" (WorkSection.tsx:282). The repo README is titled "Isolated Lending Market". | "LendCore Protocol" |
| 28 | liveUrl `frontend-ashen-omega-89.vercel.app` | SUPPORTED | GitHub repo `homepage` = that URL (the live site was not fetched) | none |
| 54 | "Sepolia Live" | SUPPORTED | Broadcasts on chainId 11155111; frontend targets Sepolia addresses (addresses.ts) | none |
| 57 | "Next.js Frontend" | SUPPORTED | frontend/package.json `"next": "^16.1.6"` | none |
| 61 | "built with Solidity 0.8.30 and Foundry" | SUPPORTED | foundry.toml:15 `solc_version = "0.8.30"` | none |
| 62 | "featuring UUPS upgradeable contracts" | WEAK | Only MarketV1 is UUPS (MarketV1.sol:53). Vault, IRM, OracleRouter and RiskEngine are plain contracts. | "a UUPS-upgradeable market contract (MarketV1)" |
| 62-63 | "multi-sig governance with Timelock" | WEAK | MarketTimelock (2-day delay) owns the protocol, but the proposer/executor is `vm.envOr("MULTISIG_ADDRESS", deployer)` (DeployAll.s.sol:97). Both Sepolia broadcasts show proposer/executor = deployer EOA 0xd0D2…3ECC. No Safe is in the repo. | "Timelock governance (2-day delay) with a proposer/executor role designed for a Gnosis Safe" |
| 63 | "health factor-based liquidations" | SUPPORTED | MarketV1.liquidate (l.568); README `isHealthy` | none |
| 64 | "ERC-4626 vault integration" | SUPPORTED | `Vault is ERC4626` (Vault.sol:35) | none |
| 64-65 | "real-time event-driven indexer backed by Supabase with a Next.js monitoring dashboard" | SUPPORTED | backend/src/indexer (block-based getLogs), Prisma/Supabase, Next.js monitoring pages | none |
| 85 | "UUPS Upgradeable" tag | SUPPORTED | MarketV1.sol:9,53,162 | none |
| 91 | "ERC-4626 Vaults" tag | SUPPORTED | Vault.sol:35; 3 vaults in vault-registry.ts | none |
| 97 | "Timelock Governance" tag | SUPPORTED | GovernanceSetup.sol:78 MarketTimelock; delay 172800 in broadcast | none |
| 103 | "Event-Driven Indexer" tag | SUPPORTED | backend/src/indexer/* | none |
| 111 | "Tested With Foundry" | SUPPORTED | 8 active *.t.sol, 160 tests | none |
| 119 | "License: MIT" | WEAK | SPDX MIT headers only. The README links `LICENSE`, which does not exist, and the GitHub license field is null. | Add a LICENSE file, or "SPDX: MIT" |
| 147-149 | "Whitelisted ERC20 tokens as collateral with health factor-based system... Isolated markets keep risk contained per market pair." | SUPPORTED | `addCollateralToken` onlyMarketAdmin (MarketV1.sol:263); USDC/WETH/WBTC market+vault pairs (vault-registry.ts) | none |
| 160 | "Dynamic interest rates (2%–60% APR) based on utilization." | CONTRADICTED | With the deployed params (2% base, 4% slope1, 60% slope2, 80% kink), `getMaxRate()` = 2 + 0.8×4 + 0.2×60 = 17.2%. The README states "2%–17.2% APR range". | "Dynamic borrow rates (2%–17.2% APR) based on utilization." |
| 161 | "Base 2% → Optimal 80% kink → Steep 60% slope after kink" | SUPPORTED | DeployAll.s.sol:50-53 | Optionally add "4% slope below kink" |
| 162 | "with 10% protocol fee on interest revenue" | SUPPORTED | `PROTOCOL_FEE_RATE = 0.1e18` (DeployAll.s.sol:46) | none |
| 170 | "Automated Liquidations" (heading) | WEAK | Liquidation is a permissionless call. No keeper or bot exists in the repo; the only `liquidate(` callers are script/scenarios/*.s.sol. | "Permissionless Liquidations" |
| 173 | "5% liquidation bonus protects lenders" | SUPPORTED | `LIQUIDATION_PENALTY = 0.05e18` | none |
| 173-174 | "Bad debt is isolated and tracked separately." | SUPPORTED | `badDebtAddress`; `Liquidated(..., badDebt)` event (MarketV1.sol:114,581) | none |
| 174-175 | "Underwater positions can be liquidated atomically by any caller." | SUPPORTED | `liquidate(address) external nonReentrant notSystemAddress` (no role) | none |
| 186-188 | "Standard-compliant vault tokens... Each market has its own Vault... market-controlled borrowing and share-based accounting" | SUPPORTED | OZ ERC4626; one vault per market (3) | none |
| 199 | "Chainlink + TWAP price aggregation" | WEAK | OracleRouter implements Chainlink → TWAP cross-validation → LKG. No deploy script registers a TWAP source; ITWAPOracle is implemented only by `MockTWAPOracle` in test/Mocks.sol. | "Chainlink feeds with TWAP cross-validation support and last-known-good fallback" |
| 199-200 | "with staleness checks, confidence scoring" | SUPPORTED | PriceOracle.sol:185 `maxPriceAge`; OracleRouter `getPrice` → confidence 0-100 | none |
| 200-201 | "18-decimal internal normalization supporting 6/8/18 decimal tokens safely" | SUPPORTED | OracleRouter returns 18-dec prices; tokens are 6/18/8 dec (addresses.ts) | none |
| 212-213 | "Event-driven indexer (viem polling) writes market snapshots every 60s to Supabase." | SUPPORTED | backend/src/jobs/index.ts cron `* * * * *`; viem client | none |
| 213-214 | "Next.js dashboard surfaces TVL, utilization, borrow rates, and oracle confidence in real time." | SUPPORTED | VaultTable.tsx, monitoring/{rates,oracle} pages | none |
| 231 | "A Next.js 16 app deployed on Vercel" | SUPPORTED | package.json next ^16.1.6; repo homepage on vercel.app (the README still says 15) | none |
| 232-233 | "All data flows through a REST API backed by Prisma + Supabase." | SUPPORTED | `apiBase()` (lib/apiUrl.ts); Prisma schemas; Supabase CA cert in frontend/prisma | none |
| 249 | "Market overview: TVL, total borrows, per-market severity" | WEAK | TVL and severity are shown. Total borrows is not displayed; it appears only inside tooltip text (VaultTable.tsx:21, dashboard/page.tsx:23). | "Market overview: TVL, utilization, borrow/supply APR, per-market severity" |
| 250 | "Deposit collateral and borrow against it per market" | SUPPORTED | app/(app)/borrow/page.tsx, CollateralForm.tsx, BorrowForm.tsx | none |
| 251 | "Per-user position tracking with live health factors" | SUPPORTED | borrow/page.tsx:132-137 health factor display via usePositions | none |
| 252 | "Recent liquidation event feed" | WEAK | `/api/liquidations` exists, but no page or component calls it, and there is no /liquidations route under app/(app) | "Liquidation events indexed and served via the /liquidations API" |
| 263-266 | "/monitoring/liquidity, /utilization, /rates, /oracle" | SUPPORTED | app/(app)/monitoring/{liquidity,utilization,rates,oracle}/page.tsx | none |
| 286-313 | API table (/api/vaults, /api/metrics, /api/history ranges 24h/7d/30d/90d, /api/positions, /api/liquidations default 20 max 100, /api/indexer GET/POST start/stop) | SUPPORTED | frontend/src/app/api/*/route.ts (liquidations: `limit \|\| "20"`, `Math.min(..,100)`; TimeRange type). Note: production uses the Express backend paths `/markets`, `/metrics`, ... with no `/api` prefix (README API Reference). | Optionally list the backend paths |
| 330-333 | "The indexer (frontend/src/lib/indexer/) ... via viem event polling at a 15-second interval. Market snapshots are written every 60 seconds" | WEAK | That code exists (`EVENT_POLLING_INTERVAL = 15_000`, `SNAPSHOT_INTERVAL = 60_000`), but the README says the production indexer is backend/src/indexer: getLogs per confirmed block (tip − 12), SyncState cursor, 20-block reorg window, on Railway | "The indexer (backend/src/indexer/, Node.js on Railway) processes getLogs per confirmed block (tip − 12) with a SyncState cursor and 20-block reorg rollback; node-cron writes market snapshots every 60 s." |
| 349 | "Polls MarketV1 via viem.watchContractEvent" | WEAK | backend/src/indexer/listener.ts:7: "This replaces the previous watchContractEvent callback approach" | "Fetches MarketV1 logs per block via getLogs (watchBlockNumber for chain tip)" |
| 350-352 | CollateralDeposited/Withdrawn, Borrowed/Repaid/Liquidated, GlobalBorrowIndexUpdated | SUPPORTED | README indexer flow; listener.ts switch | none |
| 363-366 | "Multicall reads...", "liquidityDepthRatio, distanceToKink", "4-level severity scoring", "Writes MarketSnapshot" | SUPPORTED | snapshot.ts:31,77,95; severity 0-3 (lib/severity.ts) | none |
| 377-379 | "getUserPosition(user)...", "collateral value, debt, health factor, borrowing power", "upserted idempotently on (txHash, logIndex)" | SUPPORTED | position.ts:20; liquidation.ts:25-27 `txHash_logIndex` | none |
| 390-393 | Schema: Market, MarketSnapshot, UserPositionSnapshot, LiquidationEvent | SUPPORTED | prisma/schema.prisma (also has SyncState, IndexedBlock, MarketParams, MetricSnapshot) | none |
| 423 | "ERC1967 compliant proxy contracts" | SUPPORTED | `ERC1967Proxy` CREATE in broadcasts | none |
| 424, 630 | "49-slot storage gap" / "Storage Gaps (49 slots)" | SUPPORTED | MarketStorageV1.sol:137 `uint256[49] private __gap` | none |
| 425 | "Separated storage layout (MarketStorageV1)" | SUPPORTED | src/core/MarketStorageV1.sol | none |
| 426 | "Upgrade authorization enforced in implementation" | SUPPORTED | MarketV1.sol:162 `_authorizeUpgrade ... onlyUpgrader` | none |
| 437, 644 | "TimelockController with 2-day delay on all owner actions" / "2-day Timelock on all governance actions" | SUPPORTED | TIMELOCK_DELAY = 2 days; DeployAll transfers Market, OracleRouter, IRM, Vault, RiskEngine, Guardian and RiskProposer ownership to the timelock and renounces the deployer's timelock admin | none |
| 438, 627 | "Emergency Guardian for instant borrow-only pause" | SUPPORTED | EmergencyGuardian.emergencyPause (pause only, GovernanceSetup.sol) | none |
| 439 | "Deposits, withdrawals, and repayments unaffected by pause" | SUPPORTED | MarketV1Test: testPauseAllowsDeposits/Withdrawals/Repayments | none |
| 440 | "Multi-sig ready (Gnosis Safe compatible)" | SUPPORTED | The timelock accepts any proposer address; the Safe flow is documented in GovernanceSetup.sol ("ready", not deployed) | none |
| 457-469 | Role table Owner / Guardian / Timelock (2 days, instant) | SUPPORTED | matches DeployAll and GovernanceSetup | none |
| 472-474 | "Multisig: Proposes and executes timelock operations" | WEAK | On Sepolia the proposer/executor is the deployer EOA (broadcast MarketTimelock args) | "Proposer/Executor: deployer key on Sepolia (designed for a Gnosis Safe)" |
| 492 | "All contracts are deployed ... on Sepolia testnet." | SUPPORTED | 2026-01-30 DeployAll and 2026-02-25 DeployMarkets broadcasts | none |
| 492 | "...and verified" | UNVERIFIABLE | README deploy command uses `--verify`, but Etherscan was not checked | Keep only after checking Etherscan for the current addresses |
| 493 | "The monitoring frontend is live on Vercel." | SUPPORTED | Repo homepage; the URL was not fetched | none |
| 506-515 | MarketV1 (Proxy) 0xC223C0634c6312Cb3Bf23e847f1C21Ae9ee9E907 | CONTRADICTED | Superseded proxy from the 2026-01-20 run. The app uses the USDC market proxy 0x12f8DA89619C40553d9eA50aAce593cEb2f3eFcE (addresses.ts:7). | USDC market 0x12f8DA89619C40553d9eA50aAce593cEb2f3eFcE (optionally add WETH market 0x9ef4141b954947800A47F46D11a6B2f366d1673b and WBTC market 0xD1928f50281c65fBC73c8a644D259F1A6633AC56) |
| 519-528 | Vault (ERC-4626) 0xE5543F72AF9411936497Dc7816eB4131bB705D3B | CONTRADICTED | Superseded, from the 2026-01-20 run | 0xE8323c3d293f81C71232023367Bada21137C055E |
| 532-541 | OracleRouter 0xaA6B38118a2581fe6659aFEA79cBF3829b848bD7 | CONTRADICTED | This address is a PriceOracle, not an OracleRouter. The 2026-01-20 run deployed no OracleRouter. | 0xf0a440147AAC2FF4349ca623f8bf9BD96EA43843 |
| 545-554 | InterestRateModel 0x9997ACfd06004a2073B46A974258a9EC1066D7E0 | CONTRADICTED | Superseded, from the 2026-01-20 run | 0x7Eca31bB8e6C9369b34cacf2dF32E815EbdcAdB2 (USDC market IRM) |
| 558-567 | MarketTimelock 0xF36B006869bF22c11B1746a7207A250f2ab0D838 | CONTRADICTED | Superseded, from the 2026-01-20 run | 0xE97D8FceEA76Bf5855F33e4aede175EEf79546DF |
| 587-588 | USDC 0x4949E3c0fBA71d2A0031D9a648A17632E65ae495 | CONTRADICTED | This is a MockStrategy ("USDC Strategy"), not a token (DeployMocks run-1764798589447) | 0xa23575D09B55c709590F7f5507b246043A8cF49b |
| 591-592 | WETH 0x4F61DeD7391d6F7EbEb8002481aFEc2ebd1D535c | CONTRADICTED | This is MockERC20 "Wrapped Bitcoin"/WBTC from the same old run | 0x655Af45748C1116B95339d189B1556c92d73ff77 |
| 595-596 | WBTC 0x773269dE75Ec35Bd786337407af9E725e0E32dD5 | CONTRADICTED | This is a MockPriceFeed (answer 1e8, i.e. the USDC/USD mock) from the same old run | 0x3bCFE4F6f3b11c8dB62f8302dc53f5CCdb51F9c3 |
| 626 | "ReentrancyGuard on all state-changing functions" | WEAK | nonReentrant is on depositCollateral/withdrawCollateral/borrow/repay/liquidate. Admin setters and `updateGlobalBorrowIndex` (MarketV1.sol:1147) lack it. | "ReentrancyGuard on all user-facing state-changing functions" |
| 628 | "Oracle staleness checks prevent stale price exploitation" | SUPPORTED | PriceOracle.sol:185 | none |
| 629 | "18-decimal internal accounting prevents rounding errors" | WEAK | Normalisation reduces precision loss but cannot prevent rounding | "18-decimal internal accounting normalises 6/8/18-decimal tokens" |
| 641 | "Health factor prevents over-leveraging (LLTV 85%)" | SUPPORTED | `LLTV = 0.85e18` | none |
| 642-643 | "5% liquidation bonus" / "Bad debt isolated and tracked separately" | SUPPORTED | as above | none |
| 645 | "High utilization drives rates up, discouraging bank runs" | SUPPORTED | Jump-rate IRM (InterestRateModel.sol:230-247) | none |
| 663 | "91+ passing Foundry tests" | WEAK | 160 test functions across 8 active .t.sol files (Oracle 38, RiskEngine 33, RiskProposer 22, AccessControl 21, MarketV1 20, Governance 12, RiskEngineIntegration 9, UpgradeSimulation 5). Another 54 sit in test/legacy/*.bak and are not compiled. Pass state was not run. | "160 Foundry tests across unit, integration, governance, and upgrade suites" (also update the card's "91+") |
| 663-664 | "across unit, integration, governance, and upgrade scenarios" | SUPPORTED | test/{unit,integration,governance}; UpgradeSimulationTest | none |
| 664 | "Complete NatSpec documentation throughout." | UNVERIFIABLE | NatSpec is present (MarketV1.sol has 47 `@notice`). Per-function completeness was not measured. | "NatSpec on core contracts" |
| 677-678 | Market Unit Tests: "Collateral, borrowing, repayment, liquidations, health factors, emergency pause" | WEAK | Active MarketV1Test (20 tests) covers init, ownership, upgrade auth, deposit/borrow through the proxy and pause behaviour. Liquidation and health factor are touched only indirectly. The dedicated tests are in test/legacy/MarketTest.t.sol.bak, which is not compiled. | "Proxy init, deposit/borrow via proxy, ownership & upgrade auth, borrow-pause behaviour" |
| 681-682 | Vault / ERC-4626: "Standard compliance, market-controlled borrows, share pricing" | CONTRADICTED | No active vault test file. VaultTest.t.sol.bak (23 tests) is in test/legacy and not compiled. Only 2 vault access tests exist (AccessControlTest.t.sol:331,346). | Remove the row (or restore the suite) |
| 685-686 | Oracle: "Price feed management, staleness checks, decimal normalization" | SUPPORTED | OracleRouterTest.t.sol, 38 tests | none |
| 689-690 | Governance: "Timelock delays, guardian pause, role-based access, risk proposals" | SUPPORTED | GovernanceTest 12, AccessControlTest 21, RiskProposerTest 22 | none |
| 693-694 | Integration: "Full lending cycles, price crash liquidation, bad debt scenarios" | WEAK | Active RiskEngineIntegrationTest (9 tests) covers price drop, oracle failure/staleness, TWAP cross-validation and multi-user risk. No active test exercises bad debt; that only appears in script/scenarios/Scenario_BadDebt.s.sol (Sepolia script) and the legacy .bak. | "Price-drop, oracle failure/staleness, TWAP cross-validation, multi-user risk; liquidation and bad-debt flows run as Sepolia scenario scripts" |
| 697-698 | Upgrade Simulation: "UUPS proxy upgrade safety, storage layout compatibility" | SUPPORTED | UpgradeSimulationTest.t.sol, 5 tests incl. testStorageLayout | none |

---

## 3. SwapHub DEX (`src/app/swaphub-dex-docs/page.tsx` → Enricrypto/Decentralised-Exchange)

Context: there are 4 source contracts (Factory, Pair, Router, Token), 691 lines in total, and one test file with 8 tests and 0 `expectRevert`. Not claimed on the page, but note: `broadcast/` holds Deploy and DeployRouter runs on chainId **42161 (Arbitrum One mainnet)**, with Factory 0x1adaa42b142d5c64f5a664f747161fb6c75ad594 and Router 0x333ed7be6915627f743a67da15527b4c4af2dc2e. The card says "BUILT & TESTED".

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 33, 52 | "SwapHub DEX" | SUPPORTED | Matches the card title (WorkSection.tsx:310) | none |
| 55 | "Decentralized Exchange" | SUPPORTED | Factory/Pair/Router | none |
| 59-61 | "A comprehensive decentralized exchange infrastructure with AMM pools, multi-hop routing, and institutional-grade liquidity management." | WEAK | AMM and multi-hop exist. "Institutional-grade" is unsupported: 8 tests, no audit, fixed fee, no admin or risk controls. | "A Uniswap V2-style DEX: CREATE2 pair factory, constant-product pairs with a 0.3% fee, and a router for liquidity and single/multi-hop exact-input swaps." |
| 81, 87 | "AMM", "Liquidity Pools" tags | SUPPORTED | Pair.sol | none |
| 95 | "Tested With Foundry" | SUPPORTED | test/Router.t.sol (8 tests) | none |
| 103 | "License: MIT" | WEAK | SPDX MIT headers only; no LICENSE file; GitHub license field null | Add a LICENSE file, or "SPDX: MIT" |
| 130-131 | "Constant product AMM formula providing continuous liquidity" | SUPPORTED | Pair.sol:179-184 k-invariant check with 0.3% fee | none |
| 142-143 | "Intelligent routing algorithm finding optimal swap paths across multiple liquidity pools for best execution." | CONTRADICTED | `multiHopSwap(path, amountIn, minAmountOut)` runs a caller-supplied path (Router.sol:215-254). There is no path search or price comparison. | "Multi-hop swaps along a caller-supplied token path, with a minimum-output check on the final amount." |
| 154-155 | "liquidity provision with LP tokens, fee distribution" | SUPPORTED | `Pair is ERC20`; fees stay in reserves, pro-rata to LPs | none |
| 155 | "and impermanent loss mitigation" | CONTRADICTED | No IL-related mechanism anywhere in src | Remove |
| 184 | "Permissionless pool deployment" | SUPPORTED | Factory.createPair has no access control (Factory.sol:20-30) | none |
| 185-186 | "ERC-20 pair support", "Initial liquidity provision" | SUPPORTED | Pair.mint; Router.addLiquidity | none |
| 187 | "Fee tier configuration" | CONTRADICTED | The 0.3% fee is hard-coded (Pair.sol:180-181; Router.sol:288 `997/1000`). There is no fee setter. | "Fixed 0.3% swap fee to LPs" |
| 198-201 | "ERC-20 LP token issuance", "Proportional liquidity tracking", "Fee accumulation", "Withdrawal mechanics" | SUPPORTED | Pair mint/burn; Router.removeLiquidity | none |
| 231 | "Slippage Protection on swaps" | SUPPORTED | `minAmountOut` (Router.sol:174,198,218,251); amountAMin/BMin | none |
| 234 | "Deadline Validation for transactions" | CONTRADICTED | `grep -ri deadline src` returns 0. No function takes a deadline. | Remove |
| 237 | "Reentrancy Guards on critical functions" | SUPPORTED | Pair mint/burn/swap and Router add/removeLiquidity are `nonReentrant` | none |
| 240 | "Access Control for admin functions" | CONTRADICTED | No admin functions, owner or feeTo exist (`grep -i owner\|admin src` returns 0) | "No privileged admin functions (permissionless factory)" |
| 252 | "Sandwich attack resistance" | WEAK | Only the user-set minimum output bounds losses; no MEV protection | "Slippage bounds limit sandwich losses" (or remove) |
| 253 | "Front-running protection" | WEAK | Same as line 252 | Merge with line 252 |
| 254 | "Flash loan exploit prevention" | WEAK | No flash-swap feature and no specific defence or test; only nonReentrant | Remove |
| 255 | "Oracle manipulation safeguards" | CONTRADICTED | No oracle. `blockTimestampLast` is stored, but there are no price0/1CumulativeLast | Remove |
| 272-273 | "Extensive testing for swap mechanics, liquidity management, routing algorithms, and edge case scenarios." | CONTRADICTED | 8 tests in total and 0 revert/edge tests | "8 Foundry tests covering pair creation, mint/burn, swaps, router liquidity and a multi-hop swap." |
| 290-291 | Swap Operations "45+": "Exact input/output, multi-hop" | CONTRADICTED | 3 swap tests (testSwap, testSwapTokenForToken, testMultiHopSwap). Exact-output swaps do not exist (no getAmountIn / exact-out function). | "Swaps / 3 / Exact-input single and multi-hop" |
| 297-298 | Liquidity Management "35+": "Add/remove liquidity, fees" | CONTRADICTED | 4 tests (testMintLiquidity, testBurnLiquidity, testAddLiquidity, testRemoveLiquidity) | "Liquidity / 4 / Mint, burn, router add/remove" |
| 302-303 | Routing Logic "25+": "Path finding, price optimization" | CONTRADICTED | 1 test (testMultiHopSwap); no path finding exists | "Pair factory / 1 / createPair" (and fold multi-hop into Swaps) |
| 307-308 | Edge Cases "20+": "Slippage, deadlines, failures" | CONTRADICTED | 0 tests use expectRevert; no deadline feature | Remove the row |

---

## 4. VaultForge (`src/app/vault-forge-docs/page.tsx` → Enricrypto/vault-forge-crypto-bank)

Key finding: the per-tier "APY" is never paid. `Bank.withdraw` pays `convertToAssets(shares)` minus the penalty, and `getPositionValue` = `convertToAssets`. `TierManager.calculateInterest` is called only to size the early-withdrawal penalty (Bank.sol:175, 296). Depositor yield therefore comes only from redistributed penalties, shared pro-rata across all shares of that token regardless of tier. Not claimed on the page: `deployment-sepolia.md` lists a Sepolia deployment (Bank 0x24E5…93f5, 2025-12-01), while the card says "BUILT & TESTED".

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 33, 52 | "VaultForge" | SUPPORTED | Matches the card title (WorkSection.tsx:334) | none |
| 55 | "Multi-Tier Savings Protocol" | SUPPORTED | TierManager tiers 0-3 | none |
| 59-60 | "A comprehensive multi-tier crypto savings system with lock periods, tiered APY rates, and penalty redistribution mechanisms." | WEAK | Lock periods and penalty redistribution exist. Tier APY values are configured but used only to compute penalties; no interest is paid out. | "A multi-tier, multi-token savings system with lock periods, per-tier rates that size early-exit penalties, and penalty redistribution to remaining depositors." |
| 86 | "ERC-20" tag | SUPPORTED | Any ERC20 via setSupportedToken | none |
| 94 | "Tested With Foundry" | SUPPORTED | 4 test files, 115 tests | none |
| 102 | "License: MIT" | WEAK | SPDX MIT headers. The README says "see the LICENSE file", but none exists. GitHub license field null. | Add a LICENSE file, or "SPDX: MIT" |
| 126-130 | "Flexible four-tier vault structure with varying lock periods and corresponding APY incentives." | WEAK | 4 tiers exist (TierManager.sol:14-17), but tier 0 has no lock and the APY is not paid as an incentive | "Four tiers (no lock, 30, 90, 180 days) with configured rates of 0/2/5/8%." |
| 140-142 | "Configurable lock durations enforce savings discipline while maximizing yield for committed capital." | WEAK | `configureTier` is onlyOwner (TierManager.sol:89), so durations are configurable. Locked capital does not earn more: penalties go pro-rata to all shares (VaultManager.distributeYield). | "Owner-configurable lock durations; early exit forfeits 50% of the tier's accrued-interest amount to the pool." |
| 153-154 | "Early withdrawal penalties are redistributed to remaining vault participants as rewards." | SUPPORTED | Bank.sol:222-226 transfers the penalty to VaultManager and calls `distributeYield` | none |
| 183-186 | "Tier 1: 30-day lock / Tier 2: 90-day lock / Tier 3: 180-day lock / Tier 4: 365-day lock" | CONTRADICTED | TierManager.sol:14-17 defines Tier 0 (no lock), Tier 1 (30d), Tier 2 (90d), Tier 3 (180d). There is no 365-day tier and no Tier 4 (MAX_TIERS = 4 means indices 0-3). | "Tier 0: no lock (0%) / Tier 1: 30 days (2%) / Tier 2: 90 days (5%) / Tier 3: 180 days (8%)" |
| 197 | "Higher APY for longer locks" | WEAK | Configured 200/500/800 bps, but used only as the penalty basis, never paid | "Higher configured rate for longer locks (sets the penalty basis)" |
| 198 | "Penalty scaling with tiers" | WEAK | Every locked tier uses the same 5000 bps (50%) penalty rate, a flat-rate model (TierManager.sol:54,62,70,151). Only the absolute amount grows with the tier's rate. | "Flat 50%-of-accrued-interest penalty" |
| 199 | "Operator commission tracking" | CONTRADICTED | `grep -ri "commission\|operator" src` returns 0. There is only a referral-code registry that records a referrer per position (Bank.sol:98-103,140,367) and pays nothing. | "Referral codes (referrer recorded per position)" |
| 200 | "Dynamic reward distribution" | WEAK | The only reward path is penalties added to vault assets (distributeYield) | "Penalties raise share value for all depositors of that token" |
| 230 | "Lock Time Enforcement on withdrawals" | WEAK | Withdrawals before lock end are allowed with a penalty (Bank.sol:167-192). The lock prices an exit; it does not block one. | "Lock-end check on withdrawal; early exit penalised" |
| 233 | "Penalty Validation calculations" | SUPPORTED | Penalty capped at accrued interest (Bank.sol:190-192); configureTier caps penalty ≤ 100% | none |
| 236 | "State Consistency checks" | UNVERIFIABLE | Too vague. Custom-error checks exist (PositionDoesNotExist, InsufficientShares). | Name the checks or remove |
| 239 | "Access Control enforcement" | SUPPORTED | Ownable `onlyOwner` (Bank, TierManager); VaultManager `onlyBank` | none |
| 251 | "Premature withdrawal prevention" | CONTRADICTED | Premature withdrawals are allowed, with a penalty (Bank.sol:167-226) | "Early-withdrawal penalty (50% of accrued interest)" |
| 252 | "Penalty calculation integrity" | SUPPORTED | Cap logic plus TierManager.t.sol (48 tests) | none |
| 253 | "Reward distribution safety" | UNVERIFIABLE | Vague. distributeYield is `nonReentrant onlyBank` (VaultManager.sol:212). | "distributeYield restricted to Bank and reentrancy-guarded" |
| 254 | "Commission tracking accuracy" | CONTRADICTED | No commission logic exists | Remove |
| 271-272 | "Extensive testing for tier operations, lock period enforcement, penalty calculations, and withdrawal scenarios." | SUPPORTED | 115 tests: Bank 25, VaultManager 29, TierManager 48, Integration 13 | none |
| 289-311 | Count table: Tier Operations 40+, Lock Period Logic 30+, Withdrawal Management 25+, Penalty Calculations 15+ (110+ total) | WEAK | The total of 115 matches, but tests are organised per contract, not by these categories, so the category counts can't be checked. The README claims 131 (overstated vs 115). | Per-suite table: "Bank 25 / VaultManager 29 / TierManager 48 / Integration 13 (115 total)" |

---

## 5. NFT Marketplace (`src/app/nft-marketplace-docs/page.tsx` → Enricrypto/nft-marketplace)

Context: 3 contracts (NFTMarketplace, AuctionHouse, OffersManager) and 139 tests (NFTMarketplace 23, AuctionHouse 42, OffersManager 40, Integration 9, EdgeCases 15, UserFlows 10), matching the card's 139 (the README badge says 140). Sepolia deployment is in `deployments/11155111.json`: NFTMarketplace 0xe3A0…8500, AuctionHouse 0x9107…03E5, OffersManager 0x017b…98FB.

| page line | exact claim text | verdict | evidence | proposed fix |
|---|---|---|---|---|
| 32, 51 | "NFT Marketplace" | SUPPORTED | Matches the card title (WorkSection.tsx:358) | none |
| 54 | "Smart Contract System" | SUPPORTED | 3 contracts + libraries | none |
| 58-59 | "supporting fixed-price listings, English auctions, and peer-to-peer offers" | SUPPORTED | NFTMarketplace.buyNFT, AuctionHouse, OffersManager.make/acceptOffer | none |
| 60 | "with institutional-grade security." | WEAK | No audit and no formal security suite (0 reentrancy tests) | Remove (e.g. "with reentrancy guards, CEI and pull-based refunds") |
| 80, 86, 92 | "ERC-721", "Auction System", "Royalties" tags | SUPPORTED | IERC721 throughout; AuctionHouse; ERC-2981 in `_calculateFees` (NFTMarketplace.sol:329) | none |
| 100 | "Tested With Foundry" | SUPPORTED | 139 tests | none |
| 108 | "Sepolia Testnet" | SUPPORTED | deployments/11155111.json; broadcast/Deploy.s.sol/11155111 | Optionally link to a contract address rather than the explorer root |
| 135-136 | "Direct NFT sales with instant purchase capability at fixed prices set by sellers." | SUPPORTED | buyNFT (NFTMarketplace.sol:127) | none |
| 147-148 | "Time-based auction system with competitive bidding and automatic winner settlement." | WEAK | Settlement is not automatic: someone must call `settleAuction(id)` after endTime (any caller; AuctionHouse.sol:215-223) | "...with permissionless settlement once the auction ends." |
| 159-160 | "Creator royalties on secondary sales with automatic distribution to designated addresses." | SUPPORTED | ERC-2981 `royaltyInfo` receiver paid on sale in all three modules (NFTMarketplace.sol:348, AuctionHouse.sol:447, OffersManager.sol:419); applies only when the collection implements ERC-2981 | Optionally add "for ERC-2981 collections" |
| 189-191 | "Ascending bid mechanism", "Configurable duration", "Minimum bid increments" | SUPPORTED | getMinimumBid; MIN_DURATION 1h / MAX_DURATION 30d; per-auction minBidIncrement with default (AuctionHouse.sol:29-36,132) | none |
| 192 | "Automatic winner settlement" | WEAK | Same as line 147: settleAuction must be called | "Permissionless settlement after end time" |
| 197-207 | "Buyout Options: Immediate buyout price / Auction termination on buyout / Seller flexibility / Buyer convenience" | CONTRADICTED | No buyout or buy-now exists. AuctionHouse functions are createAuction, placeBid, settleAuction, cancelAuction and withdrawPending; there is only an optional reservePrice. | Replace with "Reserve Price & Anti-Sniping: optional reserve price; 15-minute auto-extension on late bids; pull-based refunds for outbid bidders" (TIME_EXTENSION, withdrawPending) |
| 236 | "ReentrancyGuard on all transfers" | SUPPORTED | nonReentrant on buyNFT, update/cancelListing, createAuction, placeBid, settle/cancelAuction, withdrawPending, make/accept/update/cancelOffer, withdrawExpiredOffer | none |
| 239 | "CEI Pattern enforcement" | SUPPORTED | README "CEI & reentrancy-safe execution"; e.g. settleAuction sets status Settled before transfers (AuctionHouse.sol:227-229) | none |
| 242 | "Approval Validation checks" | SUPPORTED | NFTMarketplace.sol:95-98, 242 (`NotApprovedForMarketplace`) | none |
| 245, 258 | "Auction State Verification" / "Invalid auction state handling" | SUPPORTED | AuctionNotActive / AuctionNotEnded reverts | none |
| 257 | "Double-spend prevention" | SUPPORTED | Status/listing cleared before transfer; approval re-checked at purchase | none |
| 259 | "Unauthorized access prevention" | SUPPORTED | onlyOwner admin; seller checks | none |
| 260 | "Royalty manipulation resistance" | WEAK | `royaltyInfo` is trusted as returned, with no cap. A royalty larger than price minus fee just reverts through checked subtraction (NFTMarketplace.sol:337). | Remove, or "Royalty read via ERC-2981 at sale time; the sale reverts if royalty exceeds proceeds" |
| 277-278 | "Full test coverage for all marketplace operations including listings, auctions, offers, and royalty distributions." | WEAK | 139 tests across unit, integration and e2e. Coverage % was not measured, and no coverage report is in the repo. | "139 Foundry tests across unit, integration and e2e suites for listings, auctions, offers and royalty payouts." |
| 293-294 | Fixed Listings "25+": "Create, cancel, purchase listings" | WEAK | NFTMarketplace.t.sol has 23. It exceeds 25 only if listing flows in integration/e2e are counted. | "23 (+ integration/e2e flows)" |
| 300-301 | English Auctions "35+": "Bidding, settlement, buyout logic" | WEAK | The count is fine: AuctionHouse.t.sol has 42. But "buyout logic" does not exist. | "42 / Bidding, settlement, extensions, refunds" |
| 305-306 | Royalties "20+": "Distribution, calculations, edge cases" | CONTRADICTED | One dedicated test (test_RoyaltiesConsistentAcrossContracts). Royalty payouts are asserted inside other tests but nowhere near 20. | "Royalty payouts asserted within listing, auction and offer tests" (drop the count) |
| 310-311 | Security "15+": "Reentrancy, state validation" | WEAK | MarketplaceEdgeCases.t.sol has 15 tests (race conditions, expiry boundaries, extensions, stress), but `grep -i reentr test` returns 0 | "Edge cases & stress / 15 / Race conditions, expiry boundaries, auction extensions, stress" |
| (table) | OffersManager tests (40) not listed | n/a | Omission, not a claim | Optionally add "Offers / 40" |
