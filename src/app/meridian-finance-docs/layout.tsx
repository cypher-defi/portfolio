import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Meridian Finance | Cypher Digital",
  description:
    "ERC-4626 compliant vaults with auto-compounding strategies for DeFi treasury management, plus an ERC20Votes token for future governance."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
