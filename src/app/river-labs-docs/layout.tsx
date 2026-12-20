import type { Metadata } from "next"

// The page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: "River Labs | Cypher Digital",
  description:
    "Website for River Labs, an AI consultancy: diagnostics, custom systems and AI training. Full-stack Next.js application."
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
