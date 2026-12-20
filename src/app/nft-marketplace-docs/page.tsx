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
  MarketplaceIcon,
  AuctionIcon,
  RoyaltyIcon
} from "@/components/icons"

export default function NFTMarketplaceDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='NFT Marketplace'
        protocolIcon={<MarketplaceIcon />}
        githubLink='https://github.com/Enricrypto/nft-marketplace'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Auctions", href: "#auctions" },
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
              NFT Marketplace
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Smart Contract System
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            A comprehensive NFT marketplace system supporting fixed-price
            listings, English auctions, and peer-to-peer offers, with
            reentrancy guards, CEI and pull-based refunds.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              NFT
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Marketplace
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              ERC-721
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Auction System
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Royalties
            </a>
            <a
              href='https://getfoundry.sh/'
              target='_blank'
              rel='noopener noreferrer'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Tested With Foundry
            </a>
            <a
              href='https://sepolia.etherscan.io'
              target='_blank'
              rel='noopener noreferrer'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'
            >
              Sepolia Testnet
            </a>
          </div>
        </header>

        <section id='overview' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-8 flex items-center gap-3'
          >
            <MarketplaceIcon /> Core Features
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
                  Fixed-Price Listings
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Direct NFT sales with instant purchase capability at fixed
                  prices set by sellers.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  English Auctions
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Time-based auction system with competitive bidding and
                  permissionless settlement once the auction ends.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Royalty System
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Creator royalties on secondary sales with automatic
                  distribution to designated addresses.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        <section id='auctions' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <AuctionIcon /> Auction Mechanisms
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
                  English Auction Details
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Ascending bid mechanism</li>
                  <li>Configurable duration</li>
                  <li>Minimum bid increments</li>
                  <li>Permissionless settlement after end time</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Reserve Price &amp; Anti-Sniping
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Optional reserve price</li>
                  <li>15-minute auto-extension on late bids</li>
                  <li>Pull-based refunds for outbid bidders</li>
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
                    <i>ReentrancyGuard</i> on all transfers
                  </li>
                  <li>
                    <i>CEI Pattern</i> enforcement
                  </li>
                  <li>
                    <i>Approval Validation</i> checks
                  </li>
                  <li>
                    <i>Auction State Verification</i>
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
                  <li>Double-spend prevention</li>
                  <li>Invalid auction state handling</li>
                  <li>Unauthorized access prevention</li>
                  <li>Royalty read via ERC-2981 at sale time; the sale reverts if royalty exceeds proceeds</li>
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
            139 Foundry tests across unit, integration and e2e suites for
            listings, auctions, offers and royalty payouts.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Feature</Th>
                  <Th>Tests</Th>
                  <Th>Scope</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Fixed Listings</Td>
                  <Td>23 (+ integration/e2e flows)</Td>
                  <Td>Create, cancel, purchase listings</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>
                    English Auctions
                  </Td>
                  <Td>42</Td>
                  <Td>Bidding, settlement, extensions, refunds</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Royalties</Td>
                  <Td>Within other suites</Td>
                  <Td>Royalty payouts asserted within listing, auction and offer tests</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Edge cases &amp; stress</Td>
                  <Td>15</Td>
                  <Td>Race conditions, expiry boundaries, auction extensions, stress</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>
      </DocsLayout>
    </>
  )
}
