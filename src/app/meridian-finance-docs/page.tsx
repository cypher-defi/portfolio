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
  YieldIcon
} from "@/components/icons"

export default function MeridianVaultDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='Meridian Finance'
        protocolIcon={<VaultIcon />}
        githubLink='https://github.com/Enricrypto/meridian-finance-yield-farming'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Features", href: "#overview" },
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
              Meridian Finance
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              ERC-4626 Yield Farming
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            An ERC-4626 vault system (OpenZeppelin ERC4626) with an Aave V3
            strategy, harvest-based compounding of strategy yield, and MRD
            (ERC20Votes) rewards via a RewardsDistributor.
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
              Smart Contracts
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              ERC-4626
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Yield Farming
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              ERC-20
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Votes-enabled token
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
            <VaultIcon /> Key Features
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
                  ERC-4626 Vault
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Built on OpenZeppelin&apos;s ERC-4626 implementation;
                  preview/max functions covered by tests.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Harvest Compounding
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Anyone can call harvest() to realise strategy yield into share
                  price (10% performance fee). MRD rewards accrue separately and
                  are claimed from the RewardsDistributor.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  MRD Voting Token
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Depositors earn MRD, an ERC20Votes token with delegation and
                  vote checkpoints, ready for future on-chain governance.
                </p>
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
            <SecurityIcon /> Security Features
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
                  Comprehensive Protections
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>
                    <i>ReentrancyGuard</i> (via OpenZeppelin)
                  </li>
                  <li>
                    Owner can pause deposits and pull all funds back from the
                    strategy
                  </li>
                  <li>
                    Relies on OpenZeppelin ERC4626 virtual-share accounting (no
                    added decimals offset)
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='red'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Attack Vectors Considered
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Reentrancy exploits</li>
                  <li>Rounding errors & precision loss</li>
                  <li>Integer overflow/underflow</li>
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
            <TestIcon /> Testing & Quality Assurance
          </Heading>

          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            119 Foundry tests covering unit, fuzz, fork and integration
            scenarios.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Test Suite</Th>
                  <Th>Coverage</Th>
                  <Th>Focus Area</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Unit Tests</Td>
                  <Td>75+</Td>
                  <Td>Core vault operations, deposit/withdraw logic</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Integration</Td>
                  <Td>12</Td>
                  <Td>Multi-contract interactions, reward distribution</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>
                    Access control &amp; reverts
                  </Td>
                  <Td>28</Td>
                  <Td>
                    Unauthorized calls, zero addresses, paused deposits, fee caps
                  </Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>
      </DocsLayout>
    </>
  )
}
