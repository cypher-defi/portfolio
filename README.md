# Cypher Digital

The website for Cypher Digital, Enrique Ibarra's software practice: [cypher-digital.com](https://cypher-digital.com). It presents client work, an engineering lab of open-source projects with a docs page each, and a contact form.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, framer-motion, Lucide and Iconify icons
- Resend for the contact form email

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

The contact form needs `RESEND_API_KEY` in `.env.local`. The footer year is set at build time (`BUILD_YEAR` in `next.config.ts`).

## Where things are

| Path | What |
|---|---|
| `src/app/page.tsx` | Home page: hero, stats, client work, what I build, engineering lab, tech stack, contact |
| `src/app/*-docs/` | One docs page per lab project; each `layout.tsx` sets that page's title and description |
| `src/app/api/contact/route.ts` | Contact form endpoint |
| `src/components/sections/` | Home page sections; `WorkSection.tsx` holds the project data for the client work and lab cards |
| `src/components/atoms`, `molecules`, `layout`, `navigation`, `icons` | Shared building blocks |
| `docs/factory-runs/` | One folder per change run: its triage, brief and review outcome |

## Content rules

Every claim on the site is checked against its repository before it is published. The evidence for the docs pages is in `docs/factory-runs/docs-claims/evidence/`. When a project changes, update its card in `WorkSection.tsx`, its docs page and its `layout.tsx` description together.
