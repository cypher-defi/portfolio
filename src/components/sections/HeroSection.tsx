"use client"

import { Fragment } from "react"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"

const PixelGrid = dynamic(
  () => import("@/components/PixelGrid").then((mod) => mod.PixelGrid),
  { ssr: false }
)

interface HeroProps {
  title: string
  titleItalic: string
  description: string
  primaryCTA: string
  secondaryCTA: string
}

// Word-by-word blur-to-sharp reveal. Real spaces between the word spans keep the
// heading's text readable to screen readers and search engines.
const BlurRevealText = ({
  text,
  delay = 0,
  className = ""
}: {
  text: string
  delay?: number
  className?: string
}) => {
  const words = text.split(" ")
  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <motion.span
            initial={{ opacity: 0, filter: "blur(4px)", y: 8 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + i * 0.08,
              ease: [0.23, 1, 0.32, 1] as [number, number, number, number]
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  )
}

export const HeroSection = ({
  title,
  titleItalic,
  description,
  primaryCTA,
  secondaryCTA
}: HeroProps) => {
  const router = useRouter()
  const titleWordCount = title.split(" ").length

  return (
    <section
      className="
        relative flex items-center
        lg:min-h-[calc(100vh-80px)]
        pt-32
        lg:pt-32
        xl:pt-40
        pb-12
        lg:pb-0
        px-4 sm:px-6 lg:px-12 xl:px-24
        overflow-hidden
      "
    >
      {/* Pixel grid — ambient background texture */}
      <div className="absolute inset-0 z-0">
        <PixelGrid />
      </div>

      <div className="relative z-10 w-full mx-auto">
        <div className="max-w-2xl space-y-4 sm:space-y-8">

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] sm:leading-[1.05] lg:leading-[0.95] tracking-[-0.03em] text-[#E5E5E5]">
            {title && (
              <span className="font-light block">
                <BlurRevealText text={title} delay={0.1} />
              </span>
            )}{" "}
            <span className="font-serif italic font-light block">
              <BlurRevealText
                text={titleItalic}
                delay={title ? 0.1 + titleWordCount * 0.08 : 0.1}
              />
            </span>
          </h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="text-[#A8A8A8] font-light leading-relaxed max-w-lg text-sm sm:text-base"
          >
            {description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-wrap gap-3 sm:gap-4"
          >
            <button
              onClick={() => {
                const el = document.getElementById("work")
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
              className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm bg-[#4353ff] text-white text-xs uppercase tracking-[0.12em] font-medium hover:bg-[#5a6aff] transition-colors duration-150 flex items-center gap-2"
            >
              {primaryCTA}
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={() => router.push("/contact")}
              className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm bg-transparent text-[#E5E5E5] text-xs uppercase tracking-[0.12em] font-medium hover:bg-white/5 transition-colors duration-150 border border-white/10"
            >
              {secondaryCTA}
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
