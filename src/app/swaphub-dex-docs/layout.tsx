import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "SwapHub DEX | Cypher Digital",
  description:
    "Uniswap V2-style DEX: constant-product pairs with a 0.3% fee, liquidity provision, and multi-hop swaps along a caller-supplied path."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
