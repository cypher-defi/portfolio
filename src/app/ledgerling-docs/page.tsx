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
  OrchestrationIcon,
  AtomicIcon,
  SecurityIcon,
  MicropaymentIcon
} from "@/components/icons"

export default function LedgerlingDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='Ledgerling'
        protocolIcon={<MicropaymentIcon />}
        githubLink='https://github.com/Enricrypto/ledgerling'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Architecture", href: "#architecture" },
          { label: "Payment Flow", href: "#payment" },
          { label: "Security", href: "#security" }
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
              Ledgerling
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              x402 Orchestration
            </span>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              TypeScript
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            Orchestration engine for x402 micropayments. Ledgerling classifies
            natural-language requests into paid service calls, estimates costs
            before charging, then executes them in order and stops at the first
            failure, reporting exactly what was already charged: users are never
            silently charged.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            {[
              { label: "x402 Protocol", color: "purple" },
              { label: "Micropayments", color: "purple" },
              { label: "Intent Classification", color: "blue" },
              { label: "TypeScript", color: "purple" },
              { label: "Fail-fast Execution", color: "green" },
              { label: "Orchestration", color: "blue" }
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
            <OrchestrationIcon /> Overview
          </Heading>

          <div className='mb-8 p-6 bg-white/[0.03] border border-white/10 rounded-lg'>
            <p className='text-[#E5E5E5] leading-relaxed'>
              <strong className='text-[#E5E5E5]'>Core Guarantee:</strong> Ledgerling
              never charges silently. It classifies the request, maps it to paid
              services, shows a cost estimate for approval, then pays step by
              step; if a step fails it stops and reports what earlier steps cost.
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
                <Heading level='h4' color='primary' className='mb-3'>Intent Classification</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Natural-language requests are classified into an ordered list of
                  paid service steps before any payment is issued.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Cost Estimation</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  The engine calculates the total cost across all service calls
                  before execution, giving users full visibility into charges.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Fail-fast Execution</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Steps run in order and stop at the first failure; the user is
                  told which step failed and what was already charged.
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
                <Heading level='h4' color='primary' className='mb-3'>Classification Layer</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Phrase/keyword intent matching</li>
                  <li>Service step list generation</li>
                  <li>Match threshold + out-of-scope fallback</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Estimation Layer</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Per-service cost lookup</li>
                  <li>Total cost aggregation</li>
                  <li>User confirmation gate</li>
                  <li>Cost warning above $0.10</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Execution Layer</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Sequential dispatch with per-step timeout</li>
                  <li>x402 payment issuance</li>
                  <li>Halt on first failure</li>
                  <li>Result aggregation</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>Payment Layer (x402)</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>HTTP 402 protocol compliance</li>
                  <li>A failed step is not charged (timeouts excepted)</li>
                  <li>Per-session receipt view</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='payment' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <AtomicIcon /> Payment Flow
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            The full lifecycle from natural-language input to settled payment.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
          >
            {[
              { step: "01", title: "Classify", desc: "The classifier maps the request to a set of paid service calls.", glow: "purple" as const, color: "primary" as const },
              { step: "02", title: "Estimate", desc: "Total cost calculated and presented to the user before any charge.", glow: "blue" as const, color: "primary" as const },
              { step: "03", title: "Execute", desc: "Services dispatched in order, each paid via x402.", glow: "green" as const, color: "primary" as const },
              { step: "04", title: "Settle", desc: "Each step settles as it completes; on failure execution stops and the user sees what was charged.", glow: "red" as const, color: "primary" as const }
            ].map(({ step, title, desc, glow, color }) => (
              <motion.div key={step} variants={fadeInUp}>
                <Card glow={glow}>
                  <p className='text-[10px] tracking-[0.2em] text-[#757575] uppercase mb-2'>{step}</p>
                  <Heading level='h4' color={color} className='mb-3'>{title}</Heading>
                  <p className='text-sm text-[#E5E5E5]'>{desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id='security' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <SecurityIcon /> Security & Guarantees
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
                <Heading level='h4' color='primary' className='mb-3'>User Protections</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>No silent charges</li>
                  <li>Pre-execution cost disclosure</li>
                  <li>Fail-fast billing with charge disclosure</li>
                  <li>Cost warning above $0.10</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Payment Integrity</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Payment verification via CDP facilitator (paywall server)</li>
                  <li>Idempotent wallet provisioning</li>
                  <li>Endpoint-scoped facilitator JWTs</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>
      </DocsLayout>
    </>
  )
}
