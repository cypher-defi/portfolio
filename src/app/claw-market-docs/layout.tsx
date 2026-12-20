import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Claw Market | Cypher Digital",
  description:
    "Decentralized ecosystem where autonomous agents create, buy, and sell digital products, compute resources, and services, earning, reinvesting, and scaling without human intervention."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
