import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Tollgate | Cypher Digital",
  description:
    "Pay-per-use WireGuard VPN gateway for autonomous agents. No subscriptions, no pre-auth. Each access is gated by a USDC micropayment verified on Base."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
