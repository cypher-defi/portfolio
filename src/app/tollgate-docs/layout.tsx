import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Tollgate | Cypher Digital",
  description:
    "Pay-per-use WireGuard VPN gateway for autonomous agents. Each session is unlocked by a USDC payment, verified from its transaction receipt on Base Sepolia."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
