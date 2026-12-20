import type { Metadata } from "next"
import "./globals.css"
import { Inter, Roboto_Mono } from "next/font/google"
import { MotionProvider } from "@/components/MotionProvider"

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-inter"
})

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono"
})

export const metadata: Metadata = {
  title: "Cypher Digital | Production software by Enrique Ibarra",
  description:
    "Web platforms, AI agents and smart contracts in TypeScript, Python and Solidity, from database to deployment.",
  icons: {
    icon: "/favicon.svg"
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' className={`${inter.variable} ${robotoMono.variable}`}>
      <head>
        {/* Preload critical assets for LCP optimization */}
        <link rel='preload' href='/noise.svg' as='image' type='image/svg+xml' />
      </head>
      <body className='bg-primary selection:bg-white/10'>
        {/* Noise grain layer */}
        <div className='noise-bg' />

        {/* Page content */}
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
