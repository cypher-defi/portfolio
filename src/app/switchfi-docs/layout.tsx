import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "SwitchFi | Cypher Digital",
  description:
    "Decentralized exchange frontend with token swaps, liquidity management, and real-time on-chain interactions. Built with Next.js, TailwindCSS, wagmi, and viem."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
