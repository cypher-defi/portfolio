"use client"

import React from "react"
import { Heading } from "@/components/atoms/Heading"
import { DocsLayout } from "@/components/layout/DocsLayout"
import { Navigation } from "@/components/navigation/Navigation"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer } from "@/components/animations/variants"
import { Card } from "@/components/molecules/Card"
import {
  ArchitectureIcon,
  RocketIcon,
  AIIcon,
  UIIcon,
  DocsIcon,
  SecurityIcon
} from "@/components/icons"

export default function RiverLabsDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='River Labs'
        protocolIcon={<AIIcon />}
        githubLink='https://github.com/Enricrypto/river-labs'
        liveUrl='https://www.riverlabs-ai.com/'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Architecture", href: "#architecture" },
          { label: "Features", href: "#features" },
          { label: "Tech Stack", href: "#stack" }
        ]}
      />

      <DocsLayout>
        <header className='space-y-4 pt-6 pb-16 border-t border-white/5'>
          <div className='flex items-center gap-4 flex-wrap'>
            <Heading
              level='display-lg'
              color='primary'
              className='mb-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
            >
              River Labs
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              AI Consultancy
            </span>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Live
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            Website for River Labs, an AI consultancy: diagnostics, custom
            systems and AI training. A full-stack Next.js application with a
            responsive, multilingual (PT/EN/ES) interface. It presents the
            firm&apos;s services and runs the free diagnostic and contact intake.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            {[
              { label: "Next.js", color: "purple" },
              { label: "TailwindCSS", color: "purple" },
              { label: "TypeScript", color: "purple" },
              { label: "Live", color: "green" }
            ].map(({ label, color }) => {
              const styles: Record<string, string> = {
                blue: "bg-white/5 border-white/15 text-[#E5E5E5]",
                green: "bg-white/5 border-white/15 text-[#E5E5E5]",
                purple: "bg-white/5 border-white/15 text-[#E5E5E5]"
              }
              return (
                <span key={label} className={`px-3 py-1 border rounded-full text-sm ${styles[color]}`}>
                  {label}
                </span>
              )
            })}
          </div>
        </header>

        <section id='overview' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-8 flex items-center gap-3'>
            <DocsIcon /> Overview
          </Heading>

          <div className='mb-8 p-6 bg-white/[0.03] border border-white/10 rounded-lg'>
            <p className='text-[#E5E5E5] leading-relaxed'>
              <strong className='text-[#E5E5E5]'>Mission:</strong> River Labs
              is an AI consultancy: diagnostics, custom systems built inside the
              client&apos;s infrastructure, and AI training. This site presents
              those services in PT/EN/ES and runs the free diagnostic intake,
              available live at{" "}
              <a
                href='https://www.riverlabs-ai.com/'
                target='_blank'
                rel='noopener noreferrer'
                className='text-[#E5E5E5] hover:underline'
              >
                riverlabs-ai.com
              </a>
              .
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-3 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>Diagnostic Intake</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Multi-step diagnostic form (lib/diagnostic-steps.ts) posted to
                  /api/diagnostic-free and emailed via Nodemailer.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Responsive UI</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Multilingual Next.js interface (app/[lang], PT/EN/ES).
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Live Platform</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Deployed at riverlabs-ai.com.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='architecture' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <ArchitectureIcon /> Architecture
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>Frontend</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Next.js App Router</li>
                  <li>TailwindCSS styling system</li>
                  <li>TypeScript throughout</li>
                  <li>Responsive design</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Deployment</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Vercel deployment pipeline</li>
                  <li>Custom domain (riverlabs-ai.com)</li>
                  <li>Edge network delivery</li>
                  <li>Continuous deployment</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='features' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <RocketIcon /> Features
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>Services and Intake</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Free diagnostic flow (/[lang]/diagnostic)</li>
                  <li>Contact form to email (Nodemailer)</li>
                  <li>Case studies and articles (/[lang]/cases, /conteudo/artigos)</li>
                  <li>AI training page (/[lang]/capacitacao)</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Site Structure</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Localized routes PT/EN/ES</li>
                  <li>Client study pages</li>
                  <li>SEO: sitemap.ts, robots.ts, OG image</li>
                  <li>Privacy page</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='stack' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <UIIcon /> Tech Stack
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
          >
            {[
              { name: "Next.js", desc: "React framework with App Router", glow: "purple" as const, color: "primary" as const },
              { name: "TailwindCSS", desc: "Utility-first styling", glow: "purple" as const, color: "primary" as const },
              { name: "TypeScript", desc: "Type-safe development", glow: "blue" as const, color: "primary" as const },
              { name: "Vercel", desc: "Production deployment", glow: "green" as const, color: "primary" as const }
            ].map(({ name, desc, glow, color }) => (
              <motion.div key={name} variants={fadeInUp}>
                <Card glow={glow}>
                  <Heading level='h4' color={color} className='mb-2'>{name}</Heading>
                  <p className='text-sm text-[#E5E5E5]'>{desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </DocsLayout>
    </>
  )
}
