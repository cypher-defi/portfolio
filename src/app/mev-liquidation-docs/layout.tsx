import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "MEV Liquidation Engine | Cypher Digital",
  description:
    "Research system for validating liquidation MEV hypotheses on Aave v3 Arbitrum. Monte Carlo simulation with 6 bot archetypes, rolling-window backtesting, and hash-chained logging."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
