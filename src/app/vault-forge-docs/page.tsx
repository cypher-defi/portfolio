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
  VaultIcon,
  BankIcon,
  TierIcon,
  GasIcon
} from "@/components/icons"

export default function VaultForgeDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='VaultForge'
        protocolIcon={<VaultIcon />}
        githubLink='https://github.com/Enricrypto/vault-forge-crypto-bank'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Tiers", href: "#tiers" },
          { label: "Security", href: "#security" },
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
              VaultForge
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Multi-Tier Savings Protocol
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            A multi-tier, multi-token savings system with lock periods, per-tier
            rates that size early-exit penalties, and penalty redistribution to
            remaining depositors.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              DeFi
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Savings
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Tiered
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              ERC-20
            </a>
            <a
              href='https://getfoundry.sh/'
              target='_blank'
              rel='noopener noreferrer'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Tested With Foundry
            </a>
          </div>
        </header>

        <section id='overview' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-8 flex items-center gap-3'
          >
            <TierIcon /> Key Features
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Four-Tier System
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Four tiers (no lock, 30, 90, 180 days) with configured rates of
                  0/2/5/8%.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Lock Period Protection
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Owner-configurable lock durations; early exit forfeits 50% of
                  the tier&apos;s accrued-interest amount to the pool.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Penalty Redistribution
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Early withdrawal penalties are redistributed to remaining
                  vault participants as rewards.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='tiers' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <BankIcon /> Vault Tiers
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
                <Heading level='h4' color='primary' className='mb-3'>
                  Tier Configuration
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Tier 0: no lock (0%)</li>
                  <li>Tier 1: 30 days (2%)</li>
                  <li>Tier 2: 90 days (5%)</li>
                  <li>Tier 3: 180 days (8%)</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Rate &amp; Penalty Structure
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>
                    Higher configured rate for longer locks (sets the penalty
                    basis)
                  </li>
                  <li>Flat 50%-of-accrued-interest penalty</li>
                  <li>Referral codes (referrer recorded per position)</li>
                  <li>Penalties raise share value for all depositors of that token</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='security' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <SecurityIcon /> Security Architecture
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
                  Protection Mechanisms
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>
                    <i>Lock-end check</i> on withdrawal; early exit penalised
                  </li>
                  <li>
                    <i>Penalty Validation</i> calculations
                  </li>
                  <li>
                    <i>Access Control</i> enforcement
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Risk Mitigation
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Early-withdrawal penalty (50% of accrued interest)</li>
                  <li>Penalty calculation integrity</li>
                  <li>distributeYield restricted to Bank and reentrancy-guarded</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='testing' className='py-20'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <TestIcon /> Comprehensive Testing
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            Extensive testing for tier operations, lock period enforcement,
            penalty calculations, and withdrawal scenarios.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Test Suite</Th>
                  <Th>Tests</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Bank</Td>
                  <Td>25</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>VaultManager</Td>
                  <Td>29</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>TierManager</Td>
                  <Td>48</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Integration</Td>
                  <Td>13</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Total</Td>
                  <Td>115</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>
      </DocsLayout>
    </>
  )
}
