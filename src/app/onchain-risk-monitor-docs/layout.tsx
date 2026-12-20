import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Onchain Risk Monitor | Cypher Digital",
  description:
    "On-chain risk monitoring system for Aave. Collects blockchain metrics, visualizes them in Grafana, and generates alerts via email and Telegram with full auditability."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
