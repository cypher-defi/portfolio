"use client"

import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { Card } from "@/components/molecules/Card"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

// --- ICONS ---
const GitHubIcon = () => (
  <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor'>
    <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
  </svg>
)

const DocsIcon = () => (
  <svg
    viewBox='0 0 24 24'
    width='18'
    height='18'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
  >
    <path d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
  </svg>
)

const DashboardIcon = () => (
  <svg
    viewBox='0 0 24 24'
    width='18'
    height='18'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
  >
    <path d='M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z' />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg
    viewBox='0 0 24 24'
    width='18'
    height='18'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
  >
    <path d='M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14' />
  </svg>
)

const LoomIcon = () => (
  <svg
    viewBox='0 0 24 24'
    width='18'
    height='18'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
  >
    <circle cx='12' cy='12' r='10' />
    <path d='M10 8l6 4-6 4V8z' fill='currentColor' stroke='none' />
  </svg>
)

// --- INTERFACES ---
interface ProjectMetadata {
  label1: string
  value1: string
  label2: string
  value2: string
  label3: string
  value3: string
  label4: string
  value4: string
}

interface ProjectTag {
  label: string
  color: "blue" | "purple" | "green" | "red"
}

interface ProjectProps {
  title: string
  description: string
  github?: string // omitted for private client repos
  docs: string
  docsIcon?: "docs" | "dashboard"
  liveUrl?: string
  loomUrl?: string
  videoUrl?: string
  metadata: ProjectMetadata
  tags: ProjectTag[]
  glow: "blue" | "purple" | "green" | "red"
}

// --- PROJECT CARD COMPONENT ---
const ProjectCard = ({
  title,
  description,
  github,
  docs,
  docsIcon = "docs",
  liveUrl,
  loomUrl,
  videoUrl,
  metadata,
  tags,
  glow
}: ProjectProps) => {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <div className='group relative'>
      {/* We keep your original glow color logic but the styling will be 'Calm' via globals.css */}
      <Card glow={glow}>
        <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-4'>
          <div className='flex-1'>
            <Heading
              level='h3'
              className='mb-2 font-light tracking-widest uppercase text-[#E5E5E5]'
            >
              {title}
            </Heading>
            <Text className='text-[#A8A8A8] font-light leading-relaxed max-w-2xl'>
              {description}
            </Text>
          </div>
          <div className='flex items-center gap-3 shrink-0'>
            {github ? (
              <a
                href={github}
                target='_blank'
                rel='noopener noreferrer'
                className='p-3 sm:p-2.5 rounded-full border border-white/5 bg-white/2 text-[#A8A8A8] hover:text-white transition-colors duration-150'
                aria-label={`View ${title} on GitHub`}
              >
                <GitHubIcon />
              </a>
            ) : (
              <span className='text-xs text-[#909090] whitespace-nowrap'>Private client code</span>
            )}
            <a
              href={docs}
              target={docs.startsWith("http") ? "_blank" : undefined}
              rel={docs.startsWith("http") ? "noopener noreferrer" : undefined}
              className='p-3 sm:p-2.5 rounded-full border border-white/5 bg-white/2 text-[#A8A8A8] hover:text-white transition-colors duration-150'
              aria-label={`View ${title} ${docsIcon === "dashboard" ? "dashboard" : "documentation"}`}
            >
              {docsIcon === "dashboard" ? <DashboardIcon /> : <DocsIcon />}
            </a>
            {liveUrl && (
              <a
                href={liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='p-3 sm:p-2.5 rounded-full border border-white/5 bg-white/2 text-[#A8A8A8] hover:text-white transition-colors duration-150'
                aria-label={`Open ${title} live app`}
              >
                <ExternalLinkIcon />
              </a>
            )}
            {loomUrl && (
              <a
                href={loomUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='p-3 sm:p-2.5 rounded-full border border-white/5 bg-white/2 text-[#A8A8A8] hover:text-white transition-colors duration-150'
                aria-label={`Watch ${title} demo`}
              >
                <LoomIcon />
              </a>
            )}
            {videoUrl && (
              <button
                onClick={() => setVideoOpen(true)}
                className='p-3 sm:p-2.5 rounded-full border border-white/5 bg-white/2 text-[#A8A8A8] hover:text-white transition-colors duration-150'
                aria-label={`Watch ${title} demo video`}
              >
                <LoomIcon />
              </button>
            )}
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 py-6 border-y border-white/3'>
          {([
            { label: metadata.label1, value: metadata.value1 },
            { label: metadata.label2, value: metadata.value2 },
            { label: metadata.label3, value: metadata.value3 },
            { label: metadata.label4, value: metadata.value4 },
          ] as const).map(({ label, value }) => (
            <div key={label}>
              <p className='font-mono text-[10px] tracking-[0.2em] text-[#909090] uppercase mb-1'>
                {label}
              </p>
              <p className='font-mono text-xs font-light text-[#CCCCCC] tracking-wider'>
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className='flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <span
              key={tag.label}
              className='px-3 py-1 rounded-full text-[10px] font-light uppercase tracking-widest border border-white/15 bg-white/3 text-[#B8B8B8]'
            >
              {tag.label}
            </span>
          ))}
        </div>
      </Card>

      {videoOpen && videoUrl && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4'
          onClick={() => setVideoOpen(false)}
        >
          <div
            className='relative bg-[#1a1a1e] rounded-2xl overflow-hidden shadow-2xl'
            style={{ width: '300px' }}
            onClick={e => e.stopPropagation()}
          >
            <div className='flex items-center justify-between px-4 py-3 border-b border-white/5'>
              <span className='font-mono text-[10px] uppercase tracking-[0.2em] text-white/40'>
                {title} · Demo
              </span>
              <button
                onClick={() => setVideoOpen(false)}
                className='text-white/40 hover:text-white transition-colors duration-150 text-sm leading-none'
              >
                ✕
              </button>
            </div>
            <video
              src={videoUrl}
              controls
              autoPlay
              playsInline
              className='w-full'
              style={{ maxHeight: '65vh' }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

// --- DATA ---
const BLOCKCHAIN_PROJECTS: ProjectProps[] = [
  {
    title: "Meridian Finance",
    description:
      "ERC-4626 vaults built on OpenZeppelin with an Aave V3 strategy and harvest-based compounding, plus an ERC20Votes token for future governance.",
    github: "https://github.com/Enricrypto/meridian-finance-yield-farming",
    docs: "/meridian-finance-docs",
    metadata: {
      label1: "STATUS",
      value1: "BUILT & TESTED",
      label2: "STANDARD",
      value2: "ERC-4626",
      label3: "CONTRACTS",
      value3: "5",
      label4: "TESTS",
      value4: "119"
    },
    tags: [
      { label: "ERC-4626", color: "blue" },
      { label: "Yield Farming", color: "blue" },
      { label: "ERC20Votes", color: "blue" },
      { label: "Foundry", color: "blue" }
    ],
    glow: "blue"
  },
  {
    title: "LendCore Protocol",
    description:
      "Isolated lending protocol with a UUPS-upgradeable market contract, Timelock governance (2-day delay), ERC-4626 vaults, and a Next.js monitoring dashboard backed by an event-driven indexer (viem + Supabase).",
    github: "https://github.com/Enricrypto/Isolated-Lending-Market",
    docs: "/lendcore-protocol-docs",
    liveUrl: "https://frontend-ashen-omega-89.vercel.app/",
    loomUrl: "https://www.loom.com/share/d7820be097ba45fba3d6d0c7373197ad",
    metadata: {
      label1: "STATUS",
      value1: "TESTNET",
      label2: "STANDARD",
      value2: "ERC-4626",
      label3: "CONTRACTS",
      value3: "13",
      label4: "TESTS",
      value4: "160"
    },
    tags: [
      { label: "Lending", color: "blue" },
      { label: "UUPS Upgradeable", color: "blue" },
      { label: "Timelock Governance", color: "blue" },
      { label: "Event-Driven Indexer", color: "blue" },
      { label: "Supabase", color: "blue" },
      { label: "Next.js", color: "blue" }
    ],
    glow: "blue"
  },
  {
    title: "SwapHub DEX",
    description:
      "Uniswap V2-style DEX: constant-product pairs with a 0.3% fee, liquidity provision, and multi-hop swaps along a caller-supplied path.",
    github: "https://github.com/Enricrypto/Decentralised-Exchange",
    docs: "/swaphub-dex-docs",
    metadata: {
      label1: "STATUS",
      value1: "BUILT & TESTED",
      label2: "MODEL",
      value2: "UNISWAP V2",
      label3: "CONTRACTS",
      value3: "3",
      label4: "FEATURES",
      value4: "Multi-Hop"
    },
    tags: [
      { label: "DEX", color: "purple" },
      { label: "Liquidity Pools", color: "purple" },
      { label: "AMM", color: "purple" },
      { label: "Constant Product", color: "purple" }
    ],
    glow: "purple"
  },
  {
    title: "VaultForge",
    description:
      "Multi-tier, multi-token savings vault with lock periods from none to 180 days, early-exit penalties sized by per-tier rates (0 to 8%), and penalty redistribution to remaining depositors.",
    github: "https://github.com/Enricrypto/vault-forge-crypto-bank",
    docs: "/vault-forge-docs",
    metadata: {
      label1: "STATUS",
      value1: "BUILT & TESTED",
      label2: "ARCHITECTURE",
      value2: "TIERED LOCK",
      label3: "CONTRACTS",
      value3: "3",
      label4: "FEATURES",
      value4: "Referral"
    },
    tags: [
      { label: "Staking", color: "green" },
      { label: "Rewards", color: "green" },
      { label: "ERC-4626-style", color: "green" }
    ],
    glow: "green"
  },
  {
    title: "NFT Marketplace",
    description:
      "NFT trading infrastructure supporting fixed-price listings, English auctions, and buy offers with ERC-2981 royalty enforcement.",
    github: "https://github.com/Enricrypto/nft-marketplace",
    docs: "/nft-marketplace-docs",
    metadata: {
      label1: "STATUS",
      value1: "TESTNET",
      label2: "TYPE",
      value2: "MARKETPLACE",
      label3: "CONTRACTS",
      value3: "3",
      label4: "TESTS",
      value4: "139"
    },
    tags: [
      { label: "NFT Trading", color: "purple" },
      { label: "Auctions", color: "purple" },
      { label: "ERC-2981 Royalties", color: "purple" },
      { label: "Sepolia Live", color: "purple" }
    ],
    glow: "purple"
  },
  {
    title: "Yield Guard Bot",
    description:
      "Modular Python bot for DeFi treasury strategy simulation. Fetches protocol metrics from Aave and Morpho, calculates financial performance with automated daily simulations.",
    github: "https://github.com/Enricrypto/yield-guard-bot",
    docs: "https://yield-guard-bot.streamlit.app/",
    docsIcon: "dashboard",
    loomUrl: "https://www.loom.com/share/53fde0958e5a4ac98eea6f675fef4d32",
    metadata: {
      label1: "STATUS",
      value1: "LIVE",
      label2: "LANGUAGE",
      value2: "PYTHON",
      label3: "DASHBOARD",
      value3: "STREAMLIT",
      label4: "PROTOCOLS",
      value4: "AAVE + MORPHO"
    },
    tags: [
      { label: "Python", color: "purple" },
      { label: "Streamlit", color: "purple" },
      { label: "Treasury Strategy", color: "purple" },
      { label: "Aave", color: "purple" },
      { label: "Morpho", color: "purple" },
      { label: "CI/CD", color: "purple" }
    ],
    glow: "purple"
  },
  {
    title: "MEV Liquidation Engine",
    description:
      "Research system for validating liquidation MEV hypotheses on Aave v3 Arbitrum. Monte Carlo simulation with 6 bot archetypes, rolling-window backtesting, and hash-chained logging.",
    github: "https://github.com/Enricrypto/mev-liquidation-phase-a",
    docs: "/mev-liquidation-docs",
    metadata: {
      label1: "STATUS",
      value1: "RESEARCH",
      label2: "NETWORK",
      value2: "ARBITRUM",
      label3: "TESTS",
      value3: "157",
      label4: "BOT TYPES",
      value4: "6"
    },
    tags: [
      { label: "MEV", color: "purple" },
      { label: "Liquidations", color: "purple" },
      { label: "Monte Carlo", color: "purple" },
      { label: "Aave V3", color: "purple" },
      { label: "Python", color: "purple" },
      { label: "Research", color: "purple" }
    ],
    glow: "purple"
  },
  {
    title: "Onchain Risk Monitor",
    description:
      "On-chain risk monitoring system for Aave. Collects blockchain metrics, visualizes them in Grafana, and generates alerts via email and Telegram with full auditability.",
    github: "https://github.com/Enricrypto/onchain-risk-monitor",
    docs: "/onchain-risk-monitor-docs",
    liveUrl: "https://onchain-risk-monitor.vercel.app/",
    loomUrl: "https://www.loom.com/share/22a1cc8a4d884a81acdf03c330a33da7",
    metadata: {
      label1: "STATUS",
      value1: "TESTNET",
      label2: "PROTOCOL",
      value2: "AAVE V3",
      label3: "DASHBOARD",
      value3: "GRAFANA",
      label4: "ALERTS",
      value4: "EMAIL + TELEGRAM"
    },
    tags: [
      { label: "TypeScript", color: "green" },
      { label: "Grafana", color: "green" },
      { label: "Aave V3", color: "green" },
      { label: "Monitoring", color: "green" },
      { label: "Alerts", color: "green" }
    ],
    glow: "green"
  }
]

const AI_AGENT_PROJECTS: ProjectProps[] = [
  {
    title: "Tollgate",
    description:
      "Pay-per-use WireGuard VPN gateway for autonomous agents. No subscriptions, no pre-auth. Each access is gated by a USDC micropayment verified on Base.",
    github: "https://github.com/Enricrypto/tollgate",
    docs: "/tollgate-docs",
    metadata: {
      label1: "STATUS",
      value1: "TESTNET",
      label2: "NETWORK",
      value2: "BASE",
      label3: "PAYMENT",
      value3: "USDC / x402",
      label4: "TYPE",
      value4: "VPN GATEWAY"
    },
    tags: [
      { label: "AI Agents", color: "blue" },
      { label: "x402 Payments", color: "blue" },
      { label: "WireGuard", color: "blue" },
      { label: "Base", color: "blue" },
      { label: "TypeScript", color: "blue" }
    ],
    glow: "blue"
  },
  {
    title: "Solana Predictions SDK",
    description:
      "TypeScript SDK for AI agents acting as market makers on a hybrid predictions market built on Solana, with off-chain CLOB order matching and on-chain SPL token settlement.",
    github: "https://github.com/Enricrypto/solana-predictions-sdk",
    docs: "/solana-predictions-docs",
    metadata: {
      label1: "STATUS",
      value1: "DEVELOPMENT",
      label2: "CHAIN",
      value2: "SOLANA",
      label3: "MATCHING",
      value3: "OFF-CHAIN CLOB",
      label4: "SETTLEMENT",
      value4: "ON-CHAIN SPL"
    },
    tags: [
      { label: "Solana", color: "purple" },
      { label: "AI Agents", color: "purple" },
      { label: "Market Making", color: "purple" },
      { label: "CLOB", color: "purple" },
      { label: "TypeScript", color: "purple" }
    ],
    glow: "purple"
  },
  {
    title: "Claw Market",
    description:
      "Decentralized ecosystem where autonomous agents create, buy, and sell digital products, compute resources, and services, earning, reinvesting, and scaling without human intervention.",
    github: "https://github.com/Enricrypto/claw-market",
    docs: "/claw-market-docs",
    metadata: {
      label1: "STATUS",
      value1: "DEVELOPMENT",
      label2: "STANDARD",
      value2: "ERC-4337 · PLANNED",
      label3: "PAYMENT",
      value3: "x402",
      label4: "TYPE",
      value4: "AGENT MARKETPLACE"
    },
    tags: [
      { label: "AI Agents", color: "green" },
      { label: "x402", color: "green" },
      { label: "TypeScript", color: "green" }
    ],
    glow: "green"
  },
  {
    title: "Ledgerling",
    description:
      "Orchestration engine for x402 micropayments. Classifies natural-language requests into paid service calls, estimates costs before charging, and executes them atomically. Users are never silently charged for partial work.",
    github: "https://github.com/Enricrypto/ledgerling",
    docs: "/ledgerling-docs",
    metadata: {
      label1: "STATUS",
      value1: "DEVELOPMENT",
      label2: "PROTOCOL",
      value2: "x402",
      label3: "TYPE",
      value3: "ORCHESTRATION",
      label4: "PATTERN",
      value4: "ATOMIC"
    },
    tags: [
      { label: "x402", color: "purple" },
      { label: "Micropayments", color: "purple" },
      { label: "NLP", color: "purple" },
      { label: "TypeScript", color: "purple" },
      { label: "Orchestration", color: "purple" }
    ],
    glow: "purple"
  }
]

// Live and in-progress products built for clients, shown first
const CLIENT_PROJECTS: ProjectProps[] = [
  {
    title: "Washdog",
    description:
      "Pet grooming booking platform for a dog grooming business in Santiago, Chile. Multi-step booking wizard backed by Google Calendar availability, real-time Google Places ratings, an interactive grooming frequency calculator, and automated email confirmations.",
    docs: "https://www.washdog.cl",
    docsIcon: "dashboard",
    liveUrl: "https://www.washdog.cl",
    metadata: {
      label1: "STATUS",
      value1: "LIVE",
      label2: "STACK",
      value2: "Next.js 16 + TypeScript",
      label3: "INTEGRATIONS",
      value3: "Google Calendar + Places",
      label4: "INFRA",
      value4: "Nodemailer"
    },
    tags: [
      { label: "Next.js", color: "green" },
      { label: "Google Calendar API", color: "green" },
      { label: "Google Places", color: "green" },
      { label: "TypeScript", color: "green" }
    ],
    glow: "green"
  },
  {
    title: "Weigsding Investments",
    description:
      "Luxury Mediterranean real estate advisory platform for high-net-worth clients. Sanity CMS-powered property listings with domain-driven architecture, 4-language i18n (ES/EN/PT/FR), and advanced property filtering across Barcelona, Ibiza, Brazil, and Miami.",
    docs: "https://weigsding-investments.com",
    docsIcon: "dashboard",
    liveUrl: "https://weigsding-investments.com",
    metadata: {
      label1: "STATUS",
      value1: "LIVE",
      label2: "STACK",
      value2: "Next.js 16 + Sanity CMS",
      label3: "I18N",
      value3: "ES · EN · PT · FR",
      label4: "MARKETS",
      value4: "Barcelona · Ibiza · Miami"
    },
    tags: [
      { label: "Next.js", color: "blue" },
      { label: "Sanity CMS", color: "blue" },
      { label: "next-intl", color: "blue" },
      { label: "TypeScript", color: "blue" },
      { label: "Resend", color: "blue" }
    ],
    glow: "blue"
  },
  {
    title: "River Labs",
    description:
      "Website for River Labs, an AI consultancy: diagnostics, custom systems and AI training. Full-stack Next.js application.",
    docs: "/river-labs-docs",
    liveUrl: "https://www.riverlabs-ai.com/",
    metadata: {
      label1: "STATUS",
      value1: "LIVE",
      label2: "STACK",
      value2: "Next.js + Tailwind",
      label3: "TYPE",
      value3: "AI CONSULTANCY",
      label4: "LANGUAGE",
      value4: "TypeScript"
    },
    tags: [
      { label: "Next.js", color: "purple" },
      { label: "TypeScript", color: "purple" },
      { label: "TailwindCSS", color: "purple" }
    ],
    glow: "purple"
  },
  {
    title: "Rebroker",
    description:
      "B2B real estate collaboration platform for Spain & LATAM. React Native mobile app with multi-role portals (brokers, developers, service providers), AI-powered property search, NDA signing flow, commission-split engine, and real-time chat. Express + PostgreSQL + Redis backend deployed on Railway.",
    docs: "https://rebroker-web.vercel.app/es",
    docsIcon: "dashboard",
    loomUrl: "https://www.loom.com/share/6742c4b4a3f84add843dd54437df4df6",
    metadata: {
      label1: "STATUS",
      value1: "IN PROGRESS",
      label2: "STACK",
      value2: "React Native + Express",
      label3: "DATABASE",
      value3: "PostgreSQL + Redis",
      label4: "DEPLOY",
      value4: "Railway · EAS"
    },
    tags: [
      { label: "React Native", color: "purple" },
      { label: "Expo", color: "purple" },
      { label: "Express", color: "purple" },
      { label: "PostgreSQL", color: "purple" },
      { label: "Redis", color: "purple" },
      { label: "Claude AI", color: "purple" }
    ],
    glow: "purple"
  }
]

const WEB_APP_PROJECTS: ProjectProps[] = [
  {
    title: "Lenda Finance",
    description:
      "Full-stack lending platform where users deposit real-world collateral (property, crypto, vehicles), borrow credit against it, and track their financial position in real time.",
    github: "https://github.com/Enricrypto/lenda_finance",
    docs: "/lenda-finance-docs",
    liveUrl: "https://lenda-finance.vercel.app/",
    loomUrl: "https://www.loom.com/share/920504542afb44d68be5a4caf65e7c44",
    metadata: {
      label1: "STATUS",
      value1: "LIVE",
      label2: "STACK",
      value2: "FastAPI + Next.js 16",
      label3: "DATABASE",
      value3: "PostgreSQL",
      label4: "AUTH",
      value4: "NextAuth.js"
    },
    tags: [
      { label: "FastAPI", color: "green" },
      { label: "Next.js 16", color: "green" },
      { label: "TypeScript", color: "green" },
      { label: "TanStack Query", color: "green" },
      { label: "PostgreSQL", color: "green" }
    ],
    glow: "green"
  },
  {
    title: "SwitchFi",
    description:
      "Decentralized exchange frontend with token swaps, liquidity management, and real-time on-chain interactions. Built with Next.js, TailwindCSS, wagmi, and viem.",
    github: "https://github.com/Enricrypto/SwitchFi",
    docs: "/switchfi-docs",
    metadata: {
      label1: "STATUS",
      value1: "DEMO",
      label2: "STACK",
      value2: "Next.js + Tailwind",
      label3: "LIBRARY",
      value3: "wagmi + viem",
      label4: "TYPE",
      value4: "DEX FRONTEND"
    },
    tags: [
      { label: "Next.js", color: "blue" },
      { label: "TailwindCSS", color: "blue" },
      { label: "wagmi", color: "blue" },
      { label: "viem", color: "blue" },
      { label: "TypeScript", color: "blue" }
    ],
    glow: "blue"
  }
]

// --- SECTIONS ---
const sectionHeadingClass = "text-4xl md:text-5xl font-extralight tracking-tighter text-[#E5E5E5]"

export const ClientWorkSection = () => (
  <section id='work' className='max-w-6xl mx-auto px-6 py-32 relative'>
    <Heading level='h2' className={`${sectionHeadingClass} mb-20`}>
      Client work
    </Heading>
    <div className='space-y-6'>
      {CLIENT_PROJECTS.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  </section>
)

const LAB_TABS = {
  BLOCKCHAIN: BLOCKCHAIN_PROJECTS,
  "AI & AGENTS": AI_AGENT_PROJECTS,
  "WEB APPS": WEB_APP_PROJECTS
} as const

type LabTab = keyof typeof LAB_TABS

export const LabSection = () => {
  const [activeTab, setActiveTab] = useState<LabTab>("BLOCKCHAIN")

  return (
    <section id='lab' className='max-w-6xl mx-auto px-6 py-32 relative'>
      <div className='mb-20'>
        <Heading level='h2' className={`${sectionHeadingClass} mb-4`}>
          Engineering lab
        </Heading>
        <p className='text-[#A8A8A8] text-sm leading-relaxed mb-8'>
          Protocols, agents and web apps I build to go deeper. Open source and tested.
        </p>

        <div className='flex w-full sm:inline-flex sm:w-auto p-1 bg-white/2 border border-white/5 rounded-full'>
          {(Object.keys(LAB_TABS) as LabTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none px-3 sm:px-8 py-2 rounded-full text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em] whitespace-nowrap transition-colors duration-150 ${
                activeTab === tab
                  ? "bg-[#4353ff] text-white"
                  : "text-white/30 hover:text-white/60"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab switch: a 150 ms crossfade (60 out + 90 in), no stagger or movement — tabs are clicked repeatedly */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          className='space-y-6'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.09, ease: [0.23, 1, 0.32, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.06 } }}
        >
          {LAB_TABS[activeTab].map((project: ProjectProps) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
