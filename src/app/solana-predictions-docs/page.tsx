"use client"

import React from "react"
import { Heading } from "@/components/atoms/Heading"
import {
  Table,
  THead,
  TBody,
  Tr,
  Th,
  Td
} from "@/components/molecules/DocsTable"
import { DocsLayout } from "@/components/layout/DocsLayout"
import { Navigation } from "@/components/navigation/Navigation"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer } from "@/components/animations/variants"
import { Card } from "@/components/molecules/Card"
import {
  ArchitectureIcon,
  OrderBookIcon,
  MarketMakerIcon,
  PredictionIcon,
  SecurityIcon
} from "@/components/icons"

export default function SolanaPredictionsDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='Solana Predictions SDK'
        protocolIcon={<PredictionIcon />}
        githubLink='https://github.com/Enricrypto/solana-predictions-sdk'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Architecture", href: "#architecture" },
          { label: "Order Matching", href: "#order-matching" },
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
              Solana Predictions SDK
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              AI Agent SDK
            </span>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Solana
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            TypeScript SDK enabling AI agents to act as market makers on a
            hybrid Solana predictions market: talks to an off-chain CLOB over
            REST/WS and builds on-chain settlement transactions (instruction
            builders stubbed pending the Anchor IDL).
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            {[
              { label: "Solana", color: "purple" },
              { label: "AI Agents", color: "purple" },
              { label: "Market Making", color: "blue" },
              { label: "CLOB client", color: "blue" },
              { label: "SPL settlement (stubbed)", color: "green" },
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
            <MarketMakerIcon /> Overview
          </Heading>

          <div className='mb-8 p-6 bg-white/[0.03] border border-white/10 rounded-lg'>
            <p className='text-[#E5E5E5] leading-relaxed'>
              <strong className='text-[#E5E5E5]'>Hybrid Design:</strong> The SDK
              targets a hybrid design: an off-chain CLOB API for orders and
              on-chain settlement for funds.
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
                <Heading level='h4' color='primary' className='mb-3'>Agent Market Making</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  SDK exposes primitives for AI agents to place, cancel, and
                  manage orders on prediction markets autonomously.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Off-Chain CLOB Client</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  The SDK consumes an off-chain CLOB&apos;s REST/WS API: book
                  snapshots + diffs, seq-gap resync, auto-reconnect.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Settlement Client</Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Settlement client (deposit / withdraw / claimWinnings) on a
                  @solana/kit v0 tx pipeline; instruction builders stubbed until
                  the Anchor IDL exists.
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
                <Heading level='h4' color='primary' className='mb-3'>SDK Layer</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>TypeScript client library</li>
                  <li>Market maker agent primitives</li>
                  <li>Order lifecycle management</li>
                  <li>Position tracking utilities</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>CLOB Client</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Off-chain CLOB client (REST + WS)</li>
                  <li>Bid/ask spread management</li>
                  <li>Order book state sync</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>Settlement Client</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Deposit / withdraw / claim tx pipeline (stubbed instructions)</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>Agent Integration</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Headless operation mode</li>
                  <li>Configurable quote strategy</li>
                  <li>Risk parameter config</li>
                  <li>Real-time market feed hooks</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='order-matching' className='py-20 border-t border-white/5'>
          <Heading level='h2' color='primary' className='mb-6 flex items-center gap-3'>
            <OrderBookIcon /> Order Matching
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            The SDK places and amends limit quotes against an external CLOB and
            keeps a local book in sync.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Order Type</Th>
                  <Th>Submission</Th>
                  <Th>Settlement</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Limit Order</Td>
                  <Td>Placed via signed REST</Td>
                  <Td>Settlement out of scope (stubbed)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Cancel Order</Td>
                  <Td>REST cancelOrder</Td>
                  <Td>Off-chain only</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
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
            className='grid grid-cols-1 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>Security Properties</Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Agent-held keys: SDK signs locally with a KeyPairSigner</li>
                  <li>Structured onAction audit trail</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>
      </DocsLayout>
    </>
  )
}
