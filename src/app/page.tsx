import { HeroSection } from "@/components/sections/HeroSection"
import { TechStackSection } from "@/components/sections/TechStackSection"
import { StatsSection } from "@/components/sections/StatsSection"
import { ExpertiseSection } from "@/components/sections/ExpertiseSection"
import { WorkSection } from "@/components/sections/WorkSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { Navigation } from "@/components/navigation/Navigation"
import { Footer } from "@/components/navigation/Footer"
import { Reveal } from "@/components/Reveal"

const HERO_DATA = {
  title: "Full-Stack Engineering",
  titleItalic: "AI, Blockchain and Cloud Services",
  description: `I'm Enrique Ibarra. I design and ship scalable backend APIs, database architectures, and full-stack applications — from financial SaaS platforms and mobile apps to automation services and smart contract integrations. Architecture-first. Production-grade. End to end.`,
  primaryCTA: "View Work",
  secondaryCTA: "Get In Touch"
}

// Measured from GitHub and live URLs on 2026-12-20 (docs/factory-runs/credibility-fixes/BRIEF.md)
const STATS = [
  { value: "3", label: "Client products live" },
  { value: "17", label: "Apps deployed" },
  { value: "2022", label: "Shipping since" }
]

export default function Home() {
  return (
    // Changed to #121214 (Charcoal) and text to #E5E5E5 (Soft Silver)
    <main className='bg-[#121214] text-[#E5E5E5] min-h-screen relative selection:bg-white/10 selection:text-white overflow-x-clip'>
      {/* CALM WATER & MIST BACKGROUND
          - Fixed position ensures it stays behind content
          - Z-index 0 keeps it behind the UI (Navigation/Hero)
          - GPU accelerated with transform3d for better performance
      */}
      <div
        className='fixed inset-0 pointer-events-none z-0 overflow-hidden'
        style={{ transform: "translate3d(0,0,0)" }}
      >
        {/* 1. The Grain Layer (Aura Texture) - GPU accelerated with local asset */}
        <div
          className='absolute inset-0 opacity-[0.03] contrast-150 brightness-100 z-50'
          style={{
            backgroundImage: `url("/noise.svg")`,
            willChange: "opacity",
            transform: "translate3d(0,0,0)"
          }}
        />

      </div>

      {/* CONTENT LAYER 
          Wrapped in relative z-10 to sit above the background effects
      */}
      <div className='relative z-10'>
        <Navigation />

        <HeroSection {...HERO_DATA} />

        <TechStackSection />

        <StatsSection stats={STATS} />

        <ExpertiseSection />

        <WorkSection />

        <Reveal direction='up' delay={0.1}>
          <ContactSection />
        </Reveal>

        <Reveal direction='up' delay={0.05}>
          <Footer />
        </Reveal>
      </div>

    </main>
  )
}
