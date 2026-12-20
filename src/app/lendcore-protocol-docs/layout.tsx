import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "LendCore Protocol | Cypher Digital",
  description:
    "Isolated lending protocol with a UUPS-upgradeable market contract, Timelock governance (2-day delay), ERC-4626 vaults, and a Next.js monitoring dashboard backed by an event-driven indexer (viem + Supabase)."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
