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
  SecurityIcon,
  TestIcon,
  ArchitectureIcon,
  MEVIcon,
  SimulationIcon,
  BotIcon,
  ResearchIcon,
  SafetyIcon
} from "@/components/icons"

export default function MEVLiquidationDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='MEV Liquidation Engine'
        protocolIcon={<MEVIcon />}
        githubLink='https://github.com/Enricrypto/mev-liquidation-phase-a'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Architecture", href: "#architecture" },
          { label: "Bot Archetypes", href: "#bots" },
          { label: "Safety", href: "#safety" },
          { label: "Testing", href: "#testing" }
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
              MEV Liquidation Engine
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Phase A Research
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            Research-grade simulation framework for validating liquidation MEV hypotheses
            on Aave v3 Arbitrum. Monte Carlo simulation with deterministic reproducibility
            and safety-first design.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              MEV Research
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Aave V3
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Arbitrum
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Monte Carlo
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              157 Tests
            </a>
          </div>
        </header>

        <section id='overview' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-8 flex items-center gap-3'
          >
            <ResearchIcon /> Core Findings
          </Heading>

          <div className='mb-8 p-6 bg-white/[0.03] border border-white/10 rounded-lg'>
            <p className='text-[#E5E5E5] leading-relaxed'>
              <strong className='text-[#E5E5E5]'>Primary Discovery:</strong> In simulation, latency is the
              dominant barrier for non-privileged liquidators. A liquidator operating at ~75ms latency achieves
              approximately 0% capture probability against frontrunners executing at effective latencies
              around 25ms. This represents a <em>structural constraint</em> rather than an optimization
              problem: faster local execution alone does not close a ~50ms gap to frontrunners
              in the model.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Deterministic Simulation
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Monte Carlo-based framework with explicit random seeding
                  enabling full reproducibility of all experimental results.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Rolling-Window Backtesting
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Rolling-window backtesting with bootstrap CIs and Bonferroni
                  correction on synthetic and sample position data.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Safety-First Design
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  SAFE_MODE enforcement limiting execution to testnets and forks
                  with hash-chained logging for auditability.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='architecture' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <ArchitectureIcon /> System Architecture
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            Layered architecture designed for research integrity, reproducibility,
            and comprehensive auditability across all simulation components.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Safety Layer
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Environment verification</li>
                  <li>SAFE_MODE enforcement</li>
                  <li>Chain-ID allowlist (testnets, local, mainnet fork only)</li>
                  <li>Hash-chained logging</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Data Layer
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Position loading (multi-format)</li>
                  <li>Health factor calculations</li>
                  <li>Aave V3 protocol data</li>
                  <li>Arbitrum Aave v3 client interface</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Simulation Layer
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Core Monte Carlo engine</li>
                  <li>Bot implementations</li>
                  <li>Latency modeling</li>
                  <li>Competition dynamics</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Analysis Layer
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Backtesting framework</li>
                  <li>Opportunity detection</li>
                  <li>Statistical analysis</li>
                  <li>Performance metrics</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Interface Layer
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>CLI interaction</li>
                  <li>Jupyter dashboard</li>
                  <li>Result visualization</li>
                  <li>JSON result export</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='bots' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <BotIcon /> Six Bot Archetypes (10-bot default pool)
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            Diverse competitor models simulating real-world MEV competition dynamics,
            from aggressive frontrunners to rare, high-impact tail-event bots.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0 mb-8'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Archetype</Th>
                  <Th>Strategy</Th>
                  <Th>Latency Profile</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Frontrunner</Td>
                  <Td>Aggressive pre-execution targeting</Td>
                  <Td>~25ms (privileged)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Backrunner</Td>
                  <Td>Post-transaction opportunity capture</Td>
                  <Td>~150ms nominal (×1.5 effective)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Gas-Sensitive</Td>
                  <Td>Acts only below a gas threshold</Td>
                  <Td>~100ms</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Tail-Event</Td>
                  <Td>Rare (2%), 5× size</Td>
                  <Td>bimodal ~30ms / ~200ms</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Random</Td>
                  <Td>Stochastic activation (30%)</Td>
                  <Td>~100ms</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Slippage-Aware</Td>
                  <Td>Acts when slippage ≤1.5%</Td>
                  <Td>~100ms</Td>
                </Tr>
              </TBody>
            </Table>
          </div>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Competition Dynamics
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Multi-bot simultaneous targeting</li>
                  <li>Gas cost modeling</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Latency Analysis
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Per-bot latency distributions</li>
                  <li>Privileged-latency multiplier (frontrunner ×0.5)</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='safety' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <SafetyIcon /> Safety & Auditability
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  SAFE_MODE Enforcement
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Chain-ID allowlist; mainnet only as fork</li>
                  <li>Fork environment validation</li>
                  <li>Mainnet protection guards</li>
                  <li>Environment variable checks</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Hash-Chained Logging
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Tamper-evident audit trail</li>
                  <li>Cryptographic integrity</li>
                  <li>Full reproducibility</li>
                  <li>Research verification</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Documentation
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>7 comprehensive research documents</li>
                  <li>Hypothesis documentation</li>
                  <li>Experimental design specs</li>
                  <li>Failure taxonomy and replay spec</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Risk Controls
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Pydantic data validation</li>
                  <li>Type-safe implementations</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='testing' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <TestIcon /> Comprehensive Testing
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            157 passing tests across 10 test files, ensuring research integrity and reproducibility.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Test Category</Th>
                  <Th>Count</Th>
                  <Th>Coverage</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Safe Mode</Td>
                  <Td>22</Td>
                  <Td>Environment, guards, enforcement</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Logging</Td>
                  <Td>13</Td>
                  <Td>Hash chains, integrity, audit</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Data Models</Td>
                  <Td>18</Td>
                  <Td>Positions, validation, parsing</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Health Factor</Td>
                  <Td>11</Td>
                  <Td>Calculations, edge cases, precision</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Bot Behavior</Td>
                  <Td>24</Td>
                  <Td>Archetypes, strategies, competition</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Simulation Engine</Td>
                  <Td>16</Td>
                  <Td>Monte Carlo, seeding, reproducibility</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Opportunity Detection</Td>
                  <Td>11</Td>
                  <Td>Identification, filtering, ranking</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Backtesting</Td>
                  <Td>16</Td>
                  <Td>Rolling window, validation, metrics</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Position Loader</Td>
                  <Td>6</Td>
                  <Td>Multi-format position loading</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>CLI</Td>
                  <Td>20</Td>
                  <Td>Command-line interface</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>

        <section className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <SimulationIcon /> Future Phases
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            Phase A establishes that honest, reactive liquidation strategies face structural
            disadvantages in latency-driven markets. Future phases will explore alternative approaches.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Phase B: Pre-positioned Strategies
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Exploration of predictive positioning and proactive capital deployment
                  to circumvent latency disadvantages.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Phase C: Cross-Protocol
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Analysis of liquidation opportunities across multiple lending protocols
                  and their competitive dynamics.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>
      </DocsLayout>
    </>
  )
}
