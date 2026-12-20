import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Ledgerling | Cypher Digital",
  description:
    "Orchestration engine for x402 micropayments. Classifies natural-language requests into paid service calls, estimates costs before charging, and executes them atomically. Users are never silently charged for partial work."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
