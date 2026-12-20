# Brief: client positioning, run D

The home page currently reads as a developer CV ("Full-Stack Engineering / AI, Blockchain and Cloud Services", "Open to full-stack and backend roles") and buries the client work in a tab. This run repositions it for clients of Cypher Digital: an outcome headline, client work first, the protocol and agent work as a secondary lab, and a contact section written for people with a project.

Decisions (Enrique, 2026-12-20): clients first; brand "Cypher Digital"; the contact form stays the main action; hero direction A; copy stays technical; no testimonials, client numbers or reply-time promises.

Copy rules (copywriting skill): every claim traceable to run C's evidence; no em dashes in headlines, subheadlines or CTAs; none of the banned AI tells ("it's not X, it's Y", negation lists, self-answered questions, stock openers).

## Acceptance criteria

**AC-001 — Hero: outcome, not a skills list** (MUST)
Given the hero,
then the H1 reads "Production software, built end to end." (first line "Production software,", serif italic second line "built end to end."),
the paragraph reads "Web platforms, AI agents and smart contracts in TypeScript, Python and Solidity, from database to deployment." (Enrique, 2026-12-20: no client names in the hero),
the primary CTA reads "View client work" and scrolls to `#work`,
and the secondary CTA reads "Start a project" and scrolls to `#contact` on the same page (no navigation to `/contact`).

**AC-002 — One brand: Cypher Digital** (MUST)
Given the nav, the browser title and the footer,
then the nav wordmark reads "CYPHER DIGITAL" and fits beside the logo and menu button at 390 px;
the page `<title>` is "Cypher Digital | Production software by Enrique Ibarra" and the meta description is the hero paragraph;
and the footer line reads "© {year} Cypher Digital · Enrique Ibarra" (year still from `BUILD_YEAR`), without the old category sentence.

**AC-003 — Section order follows the buyer** (MUST)
Given the home page,
then the sections appear in this order: Hero, Stats, Client work, What I Build, Engineering lab, Tech stack, Contact, Footer.

**AC-004 — Client work first** (MUST)
Given the Client work section (`id="work"`),
then its heading is "Client work", it has no tabs, and it shows Washdog, Weigsding Investments, River Labs and Rebroker in that order, using the existing project card (live and private-code links as set by run C).

**AC-005 — The rest becomes the Engineering lab** (MUST)
Given the Engineering lab section (`id="lab"`),
then its heading is "Engineering lab", one supporting line reads "Protocols, agents and web apps I build to go deeper. Open source and tested.",
and its tabs are "BLOCKCHAIN" (default), "AI & AGENTS" and "WEB APPS", where WEB APPS holds Lenda Finance and SwitchFi;
every lab project keeps its public GitHub link, and no client project appears in the lab.

**AC-006 — Navigation matches the page** (MUST)
Given the home nav,
then its links read "Client work" (`#work`), "Lab" (`#lab`) and "Contact" (`#contact`), and the blue button reads "Start a project" and scrolls to `#contact`.

**AC-007 — Contact speaks to clients** (MUST)
Given the Contact section,
then the heading reads "Tell me what you're building.",
the body reads "Send a few lines about the product, where it stands and when you need it. I reply by email.",
the message placeholder reads "What are you building, and what do you have so far?",
the button reads "Send project details" (and "Sending..." while loading),
the success message reads "Message sent. I'll reply by email." with a Lucide `Check` icon instead of the "✓" character,
and "Open to full-stack and backend roles" is gone. The fields, validation and the request to `/api/contact` are unchanged.

**AC-008 — No repeated tagline** (SHOULD)
Given the What I Build header,
then the supporting text is "Four domains. One engineer." only ("Production-grade, end to end." is removed; the hero now carries "end to end").

**AC-009 — Copy gate** (MUST)
Given every string added or changed in this run,
then none contains an em dash in a headline, subheadline or CTA, none uses the banned patterns listed above, and every factual claim maps to run C's evidence (live client sites, languages and stack used in the repos).

## Existing behaviour relied on

- Hero copy comes from `HERO_DATA` (title, italic line, description, two CTAs) — src/app/page.tsx:11
- Section order is set in the home page JSX — src/app/page.tsx:57
- The primary CTA scrolls to `#work`; the secondary CTA navigates to `/contact` — src/components/sections/HeroSection.tsx:122, src/components/sections/HeroSection.tsx:139
- Nav items and the "Connect" button; the wordmark "CYPHER" — src/components/navigation/Navigation.tsx:64, src/components/navigation/Navigation.tsx:160, src/components/navigation/Navigation.tsx:130
- Project data arrays and the tabbed `WorkSection` with `id='work'` and a FULL STACK default — src/components/sections/WorkSection.tsx:256, src/components/sections/WorkSection.tsx:464, src/components/sections/WorkSection.tsx:565, src/components/sections/WorkSection.tsx:722, src/components/sections/WorkSection.tsx:741
- Contact heading, body, success line with "✓", placeholder and button text — src/components/sections/ContactSection.tsx:36, src/components/sections/ContactSection.tsx:39, src/components/sections/ContactSection.tsx:44, src/components/sections/ContactSection.tsx:59, src/components/sections/ContactSection.tsx:76
- Footer line with "CYPHER" and the category sentence — src/components/navigation/Footer.tsx:39
- Page metadata title "Enrique | Full-Stack Engineer" — src/app/layout.tsx:19
- What I Build supporting lines — src/components/sections/ExpertiseSection.tsx:146, src/components/sections/ExpertiseSection.tsx:148
- `lucide-react` is already a dependency (used by Navigation) — src/components/navigation/Navigation.tsx:5
- Run C evidence: Washdog, Weigsding and River Labs are live client products; Rebroker is in progress; repos use TypeScript, Python and Solidity; Lenda Finance and SwitchFi repos are public.

## Inputs

Not required: the contact form's fields and its call to `/api/contact` do not change.

## Out of scope

- The `/contact` page (duplicate form and its own copy) and the docs pages: run B.
- New form fields (e.g. project type): would change `/api/contact`; noted as a test idea.
- Visual redesign of the project card into a long-form case study.

## Verification

`npx tsc --noEmit`; `npm run build`; `curl` of the built home page for the new strings and the absence of the old ones; Playwright at 1440 and 390 px: section order by DOM position, both hero CTAs and the nav button land on the right section, lab tabs and their projects, nav wordmark fits at 390 px, `document.title`.
