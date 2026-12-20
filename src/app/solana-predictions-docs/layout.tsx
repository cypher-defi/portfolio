import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Solana Predictions SDK | Cypher Digital",
  description:
    "TypeScript client SDK for AI agents acting as market makers on a hybrid Solana predictions market: a REST and WebSocket client for an off-chain CLOB, with settlement transactions stubbed until the program IDL exists."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
