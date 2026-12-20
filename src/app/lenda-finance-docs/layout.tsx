import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Lenda Finance | Cypher Digital",
  description:
    "Full-stack lending platform where users deposit real-world collateral (property, crypto, vehicles), borrow credit against it, and track their financial position in real time."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
