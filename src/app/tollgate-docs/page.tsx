"use client"

import React from "react"
import { Heading } from "@/components/atoms/Heading"
import { DocsLayout } from "@/components/layout/DocsLayout"
import { Navigation } from "@/components/navigation/Navigation"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer } from "@/components/animations/variants"
import { Card } from "@/components/molecules/Card"
import {
  SecurityIcon,
  ArchitectureIcon,
  GatewayIcon,
  VPNIcon,
  AgentIcon,
  AtomicIcon
} from "@/components/icons"

export default function TollgateDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='Tollgate'
        protocolIcon={<VPNIcon />}
        githubLink='https://github.com/Enricrypto/tollgate'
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
              Tollgate
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              AI Agent Infrastructure
            </span>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Base Sepolia
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            Pay-per-use WireGuard VPN gateway for autonomous agents. No
            subscriptions, no pre-auth: each access is gated by a USDC
            micropayment verified on Base Sepolia, enabling agents to purchase
            network access programmatically without human intervention.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            {[
              { label: "AI Agents", color: "blue" },
              { label: "x402-style 402 challenge (tx-hash proof)", color: "blue" },
              { label: "WireGuard", color: "blue" },
              { label: "Base Sepolia", color: "blue" },
              { label: "USDC", color: "green" },
              { label: "TypeScript", color: "purple" }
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
            <AgentIcon /> Overview
          </Heading>

          <div className='mb-8 p-6 bg-white/[0.03] border border-white/10 rounded-lg'>
            <p className='text-[#E5E5E5] leading-relaxed'>
              <strong className='text-[#E5E5E5]'>Core Concept:</strong> Tollgate
              removes the need for pre-registered credentials or subscriptions when
              autonomous agents need network access. Each WireGuard session is
              unlocked only after a USDC micropayment is verified on Base Sepolia: making
              network access a composable, payable primitive for AI agents.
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
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Pay-Per-Use Access
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  No subscriptions or upfront registration. Agents pay only for
                  the network sessions they actually use via USDC micropayments.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Verify Before Provision
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Payment is verified on-chain before the WireGuard tunnel is
                  provisioned. Verification reads the tx receipt via Alchemy RPC.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Agent-Native Design
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Built specifically for autonomous agents: no human interaction
                  required at any point in the access flow.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='architecture' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <ArchitectureIcon /> Architecture
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            Tollgate combines a WireGuard VPN layer with an x402-style payment
            middleware and a server-side verifier that reads Base Sepolia
            receipts, creating a fully autonomous access control system.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  VPN Layer
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>WireGuard tunnel provisioning</li>
                  <li>Redis session records with TTL</li>
                  <li>Per-agent key generation</li>
                  <li>1-hour session TTL (peer removal is manual for now)</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Payment Middleware
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>x402-style 402 challenge</li>
                  <li>USDC on Base Sepolia</li>
                  <li>Verify-then-provision, peer removed if the session store fails</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Payment Verifier
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Base Sepolia receipt verification</li>
                  <li>Payment receipt validation</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Agent Interface
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Headless API endpoints</li>
                  <li>Openfort backend wallet in demo agent</li>
                  <li>TypeScript agent simulation script</li>
                  <li>Zero human touch-points</li>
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
            The entire access flow, from payment request to tunnel provision,
            is fully programmatic and requires no human interaction.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-3 gap-6'
          >
            {[
              { step: "01", title: "Agent Requests Access", desc: "Autonomous agent sends an access request to the Tollgate endpoint.", glow: "blue" as const, color: "primary" as const },
              { step: "02", title: "x402 Payment Issued", desc: "Tollgate responds with a 402 Payment Required. Agent pays USDC via an Openfort backend wallet on Base Sepolia.", glow: "green" as const, color: "primary" as const },
              { step: "03", title: "Tunnel Provisioned", desc: "Payment verified on-chain. WireGuard tunnel is provisioned and keys returned to the agent.", glow: "purple" as const, color: "primary" as const }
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
            <SecurityIcon /> Security
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Payment Security</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>On-chain payment verification</li>
                  <li>No pre-auth credentials stored</li>
                  <li>Per-session unique keys</li>
                  <li>Replay attack prevention</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Network Security</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>WireGuard encryption</li>
                  <li>Session TTL tracked in Redis</li>
                  <li>Per-session peer and IP (/32)</li>
                  <li>No shared credentials</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>
      </DocsLayout>
    </>
  )
}
