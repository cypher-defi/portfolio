import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "VaultForge | Cypher Digital",
  description:
    "Time-locked yield optimization with tiered lock periods, dynamic APY rates up to 8%, and penalty redistribution mechanics."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
