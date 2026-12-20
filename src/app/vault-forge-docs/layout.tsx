import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "VaultForge | Cypher Digital",
  description:
    "Multi-tier, multi-token savings vault with lock periods from none to 180 days, early-exit penalties sized by per-tier rates (0 to 8%), and penalty redistribution to remaining depositors."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
