import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "Meridian Finance | Cypher Digital",
  description:
    "ERC-4626 vaults built on OpenZeppelin with an Aave V3 strategy and harvest-based compounding, plus an ERC20Votes token for future governance."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
