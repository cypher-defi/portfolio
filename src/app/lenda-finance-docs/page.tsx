"use client"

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
  BankIcon,
  LendingIcon,
  CodeIcon,
  ArchitectureIcon
} from "@/components/icons"

export default function LendaFinanceDocs() {
  return (
    <>
      <Navigation
        variant='docs'
        protocolName='Lenda Finance'
        protocolIcon={<LendingIcon />}
        githubLink='https://github.com/Enricrypto/lenda_finance'
        liveUrl='https://lenda-finance.vercel.app/'
        navItems={[
          { label: "Overview", href: "#overview" },
          { label: "Architecture", href: "#architecture" },
          { label: "API", href: "#api" },
          { label: "Data Model", href: "#data-model" },
          { label: "Deployment", href: "#deployment" }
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
              Lenda Finance
            </Heading>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Full Stack
            </span>
            <span className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5]'>
              Live on Vercel
            </span>
          </div>
          <p className='text-lg leading-relaxed max-w-4xl text-[#E5E5E5]'>
            A full-stack lending platform where users deposit real-world
            collateral (property, crypto, vehicles), borrow credit against it,
            and track their financial position. Built with a
            FastAPI backend on PostgreSQL and a Next.js 16 dashboard
            with TanStack Query and NextAuth.js.
          </p>

          <div className='flex flex-wrap gap-2 pt-4'>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              FastAPI
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              Next.js 16
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              TypeScript
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              PostgreSQL
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              TanStack Query
            </a>
            <a
              href='#'
              className='px-3 py-1 bg-white/5 border border-white/15 rounded-full text-sm text-[#E5E5E5] hover:bg-white/10 transition'
            >
              NextAuth.js
            </a>
          </div>
        </header>

        {/* OVERVIEW */}
        <section id='overview' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-8 flex items-center gap-3'
          >
            <BankIcon /> Core Features
          </Heading>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          >
            <motion.div variants={fadeInUp} className='h-full'>
              <Card glow='green' className='h-full'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Real-World Collateral
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Users deposit property, crypto, or vehicles as collateral.
                  Each asset type carries its own loan-to-value ratio: property
                  70%, crypto 50%, car 60%.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className='h-full'>
              <Card glow='blue' className='h-full'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Credit Against Collateral
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Available credit equals LTV-weighted collateral minus
                  outstanding debt (principal + accrued interest). Users can
                  only borrow up to their
                  available credit. Default interest rate: 5%.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className='h-full'>
              <Card glow='purple' className='h-full'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Financial Position Tracking
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  The dashboard shows each user&apos;s position:
                  collateral value, outstanding debt, available credit, and
                  repayment history across all loans.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className='h-full'>
              <Card glow='green' className='h-full'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Loan Lifecycle Management
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Loan lifecycle: pending → active → repaid (or rejected /
                  liquidated). Supports partial and full repayments.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className='h-full'>
              <Card glow='blue' className='h-full'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Layered Architecture
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  Clean separation of concerns: Controller (endpoints) →
                  Service (business logic) → Repository (DB queries). Pydantic
                  schemas enforce request/response validation throughout.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className='h-full'>
              <Card glow='purple' className='h-full'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Secure Authentication
                </Heading>
                <p className='text-sm text-[#E5E5E5]'>
                  NextAuth.js v4 with Credentials provider and JWT sessions.
                  Passwords hashed with Passlib + bcrypt. Auth-protected
                  dashboard route group via Next.js middleware.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* ARCHITECTURE */}
        <section id='architecture' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-4 flex items-center gap-3'
          >
            <ArchitectureIcon /> Architecture
          </Heading>
          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            The system is split into two independently deployable services: a
            FastAPI REST API handling all business logic and persistence, and a
            Next.js 16 dashboard that consumes the API via an Axios service
            layer and TanStack Query for server state management.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-10'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Backend: FastAPI
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li><code className='text-[#E5E5E5]'>main.py</code>: Controller layer (all endpoints)</li>
                  <li><code className='text-[#E5E5E5]'>service.py</code>: Business logic</li>
                  <li><code className='text-[#E5E5E5]'>repository.py</code>: Database queries</li>
                  <li><code className='text-[#E5E5E5]'>models.py</code>: SQLAlchemy ORM models</li>
                  <li><code className='text-[#E5E5E5]'>schemas.py</code>: Pydantic request/response schemas</li>
                  <li><code className='text-[#E5E5E5]'>rules.py</code>: Business rules (asset types, statuses)</li>
                  <li>Alembic for database migrations</li>
                  <li>Pytest test suite</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Frontend: Next.js 16
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Auth-protected <code className='text-[#E5E5E5]'>(dashboard)</code> route group</li>
                  <li>Pages: Overview, Assets, Loans, Settings</li>
                  <li>TanStack Query hooks for server state</li>
                  <li>Axios service layer for all API calls</li>
                  <li>Recharts for data visualizations</li>
                  <li>Tailwind CSS v4 + Solar icons (Iconify)</li>
                  <li>Sonner toast notifications</li>
                  <li>NextAuth middleware proxy for route protection</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>

          <Heading level='h4' color='primary' className='mb-4'>
            Tech Stack
          </Heading>
          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Layer</Th>
                  <Th>Technology</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>API Framework</Td>
                  <Td>FastAPI</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>ORM</Td>
                  <Td>SQLAlchemy + Alembic migrations</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Validation</Td>
                  <Td>Pydantic (request/response + settings)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Database</Td>
                  <Td>PostgreSQL</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Auth (backend)</Td>
                  <Td>Passlib + bcrypt (password hashing)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Frontend Framework</Td>
                  <Td>Next.js 16: App Router</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Language</Td>
                  <Td>TypeScript</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Styling</Td>
                  <Td>Tailwind CSS v4</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>State Management</Td>
                  <Td>TanStack Query (server state)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Auth (frontend)</Td>
                  <Td>NextAuth.js v4: Credentials + JWT</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Charts</Td>
                  <Td>Recharts</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>HTTP Client</Td>
                  <Td>Axios</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Deployment</Td>
                  <Td>Vercel (frontend)</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>

        {/* API */}
        <section id='api' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-4 flex items-center gap-3'
          >
            <CodeIcon /> API Reference
          </Heading>
          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            All endpoints are defined in the FastAPI backend. Authentication
            uses a POST to <code className='text-[#E5E5E5]'>/auth/login</code>{" "}
            which returns a token used for protected routes.
          </p>

          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Method</Th>
                  <Th>Endpoint</Th>
                  <Th>Description</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/auth/register</Td>
                  <Td>Create account</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/auth/login</Td>
                  <Td>Authenticate user (email + password)</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>GET</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/auth/me</Td>
                  <Td>Current user</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/assets/preview</Td>
                  <Td>Valuation dry-run (not saved)</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/assets</Td>
                  <Td>Deposit a new asset</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>GET</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/assets</Td>
                  <Td>List the current user&apos;s assets</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/loans/evaluate</Td>
                  <Td>Risk-engine dry-run (not saved)</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/loans</Td>
                  <Td>Request a loan</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>GET</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/loans</Td>
                  <Td>List the current user&apos;s loans</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>POST</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/loans/{`{loan_id}`}/repay</Td>
                  <Td>Repay (partial or full)</Td>
                </Tr>
                <Tr>
                  <Td className='text-[#E5E5E5]'>GET</Td>
                  <Td className='font-mono text-xs text-[#E5E5E5]'>/position</Td>
                  <Td>Current user&apos;s financial position</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>

        {/* DATA MODEL */}
        <section id='data-model' className='py-20 border-t border-white/5'>
          <Heading
            level='h2'
            color='primary'
            className='mb-4 flex items-center gap-3'
          >
            <TestIcon /> Data Model
          </Heading>
          <p className='max-w-4xl mb-8 text-[#E5E5E5]'>
            Three core tables managed by SQLAlchemy ORM with Alembic
            migrations. All relationships are enforced at the database level
            with foreign key constraints.
          </p>

          <motion.div
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'
          >
            <motion.div variants={fadeInUp}>
              <Card glow='green'>
                <Heading level='h4' color='primary' className='mb-3'>
                  users
                </Heading>
                <ul className='space-y-1 text-sm text-[#E5E5E5]'>
                  <li><code className='text-[#E5E5E5]'>id</code>: Primary key</li>
                  <li><code className='text-[#E5E5E5]'>name</code>: Full name</li>
                  <li><code className='text-[#E5E5E5]'>email</code>: Unique identifier</li>
                  <li><code className='text-[#E5E5E5]'>password_hash</code>: bcrypt hash</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  assets
                </Heading>
                <ul className='space-y-1 text-sm text-[#E5E5E5]'>
                  <li><code className='text-[#E5E5E5]'>id</code>: Primary key</li>
                  <li><code className='text-[#E5E5E5]'>user_id</code>: FK → users</li>
                  <li><code className='text-[#E5E5E5]'>type</code>: property | crypto | car</li>
                  <li><code className='text-[#E5E5E5]'>value</code>: Deposited value</li>
                  <li><code className='text-[#E5E5E5]'>appraised_value</code>: value × LTV</li>
                  <li><code className='text-[#E5E5E5]'>ltv_ratio</code>: Per asset type</li>
                  <li><code className='text-[#E5E5E5]'>status</code>: active | locked | rejected</li>
                  <li><code className='text-[#E5E5E5]'>created_at</code>: Timestamp</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='purple'>
                <Heading level='h4' color='primary' className='mb-3'>
                  loans
                </Heading>
                <ul className='space-y-1 text-sm text-[#E5E5E5]'>
                  <li><code className='text-[#E5E5E5]'>id</code>: Primary key</li>
                  <li><code className='text-[#E5E5E5]'>user_id</code>: FK → users</li>
                  <li><code className='text-[#E5E5E5]'>amount</code>: Loan principal</li>
                  <li><code className='text-[#E5E5E5]'>amount_repaid</code>: Running repayment</li>
                  <li><code className='text-[#E5E5E5]'>accrued_interest</code>: Interest owed</li>
                  <li><code className='text-[#E5E5E5]'>interest_rate</code>: Default 5%</li>
                  <li><code className='text-[#E5E5E5]'>status</code>: pending | active | repaid | rejected | liquidated</li>
                  <li><code className='text-[#E5E5E5]'>health_factor_snapshot</code>: At origination</li>
                  <li><code className='text-[#E5E5E5]'>created_at</code>: Timestamp</li>
                  <li><code className='text-[#E5E5E5]'>activated_at</code>: Timestamp</li>
                  <li><code className='text-[#E5E5E5]'>repaid_at</code>: Timestamp</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>

          <Heading level='h4' color='primary' className='mb-4'>
            Business Rules
          </Heading>
          <div className='overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0'>
            <Table>
              <THead>
                <Tr isHeader={true}>
                  <Th>Rule</Th>
                  <Th>Detail</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Allowed asset types</Td>
                  <Td>property, crypto, car</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>LTV: property</Td>
                  <Td>70% (liquidation threshold 85%)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>LTV: crypto</Td>
                  <Td>50% (liquidation threshold 65%)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>LTV: car</Td>
                  <Td>60% (liquidation threshold 75%)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Default interest rate</Td>
                  <Td>5%</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Available credit formula</Td>
                  <Td>Σ(stated value × LTV) − outstanding debt</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Health factor</Td>
                  <Td>Eligible collateral / debt ≥ 1.0 (checked at origination)</Td>
                </Tr>
                <Tr>
                  <Td className='font-medium text-[#E5E5E5]'>Borrow limit</Td>
                  <Td>Users cannot borrow beyond their available credit</Td>
                </Tr>
              </TBody>
            </Table>
          </div>
        </section>

        {/* DEPLOYMENT */}
        <section id='deployment' className='py-20'>
          <Heading
            level='h2'
            color='primary'
            className='mb-6 flex items-center gap-3'
          >
            <SecurityIcon /> Deployment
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
                  Frontend
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>Deployed on Vercel (auto-deploy on push)</li>
                  <li>
                    Live at{" "}
                    <a
                      href='https://lenda-finance.vercel.app/'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-[#E5E5E5] hover:underline'
                    >
                      lenda-finance.vercel.app
                    </a>
                  </li>
                  <li>Next.js 16 App Router + Turbopack</li>
                  <li>Environment: API_URL, NEXT_PUBLIC_API_URL, NEXTAUTH_URL, NEXTAUTH_SECRET</li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card glow='blue'>
                <Heading level='h4' color='primary' className='mb-3'>
                  Backend & Database
                </Heading>
                <ul className='list-disc list-inside space-y-2 text-sm text-[#E5E5E5]'>
                  <li>FastAPI served via Uvicorn</li>
                  <li>PostgreSQL</li>
                  <li>Alembic migrations for schema management</li>
                  <li>Environment: DATABASE_URL, SECRET_KEY, FRONTEND_URL</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </section>
      </DocsLayout>
    </>
  )
}
