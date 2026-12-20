import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "NFT Marketplace | Cypher Digital",
  description:
    "NFT trading infrastructure supporting fixed-price listings, English auctions, and buy offers with ERC-2981 royalty enforcement."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
