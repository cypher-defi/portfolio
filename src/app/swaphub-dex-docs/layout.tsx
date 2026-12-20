import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "SwapHub DEX | Cypher Digital",
  description:
    "Multi-hop DEX with constant-product AMM, liquidity provision, and optimized trade routing across pools."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
