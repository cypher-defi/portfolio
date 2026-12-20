import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Ledgerling | Cypher Digital",
  description:
    "Orchestration engine for x402 micropayments. Matches requests to paid service steps with a rule-based classifier, estimates costs before charging, and runs the steps in order, stopping at the first failure and reporting what was already charged."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
