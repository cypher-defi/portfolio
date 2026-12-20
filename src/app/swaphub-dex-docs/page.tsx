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
  SwapIcon,
  PoolIcon,
  LiquidityIcon,
  RouterIcon
} from "@/components/icons"

export default function SwapHubDEXDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='SwapHub DEX'
        protocolIcon={<SwapIcon />}
        githubLink='https://github.com/Enricrypto/Decentralised-Exchange'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Pools", href: "#pools" },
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
              SwapHub DEX
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Decentralized Exchange
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            A Uniswap V2-style DEX: CREATE2 pair factory, constant-product pairs
            with a 0.3% fee, and a router for liquidity and single/multi-hop
            exact-input swaps.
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
              DEX
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              AMM
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Liquidity Pools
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
            <SwapIcon /> Key Features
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
                  Automated Market Maker
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Constant product AMM formula providing continuous liquidity
                  with efficient price discovery mechanisms.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Multi-Hop Routing
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Multi-hop swaps along a caller-supplied token path, with a
                  minimum-output check on the final amount.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Liquidity Management
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Sophisticated liquidity provision with LP tokens and fee
                  distribution.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='pools' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <PoolIcon /> Liquidity Pools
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
                  Pool Creation
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Permissionless pool deployment</li>
                  <li>ERC-20 pair support</li>
                  <li>Initial liquidity provision</li>
                  <li>Fixed 0.3% swap fee to LPs</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  LP Token Mechanics
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>ERC-20 LP token issuance</li>
                  <li>Proportional liquidity tracking</li>
                  <li>Fee accumulation</li>
                  <li>Withdrawal mechanics</li>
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
                  Protection Mechanisms
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>
                    <i>Slippage Protection</i> on swaps
                  </li>
                  <li>
                    <i>Reentrancy Guards</i> on critical functions
                  </li>
                  <li>
                    No privileged admin functions (permissionless factory)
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
                  <li>Slippage bounds limit sandwich and front-running losses</li>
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
            8 Foundry tests covering pair creation, mint/burn, swaps, router
            liquidity and a multi-hop swap.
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
                  <Td className='font-medium text-[#E5E5E5]'>
                    Swaps
                  </Td>
                  <Td>3</Td>
                  <Td>Exact-input single and multi-hop</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>
                    Liquidity
                  </Td>
                  <Td>4</Td>
                  <Td>Mint, burn, router add/remove</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Pair factory</Td>
                  <Td>1</Td>
                  <Td>createPair</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>
      </DocsLayout>
    </>
  )
}
