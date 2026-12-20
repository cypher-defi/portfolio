import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Solana Predictions SDK | Cypher Digital",
  description:
    "TypeScript SDK for AI agents acting as market makers on a hybrid predictions market built on Solana, with off-chain CLOB order matching and on-chain SPL token settlement."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
