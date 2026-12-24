# CLAUDE.md — The New Dewata Cafe website

You are building a **lead-generation website for a beachfront seafood restaurant in Bali**. Read this file first in every session. It tells you what the project is, what to read, the rules you must not break, and how to work. Everything detailed lives in `docs/`.

**Current state (2026-12-05):** docs complete; direction chosen (Apple-minimal, very little text, black/white only, all prices in Rupiah); shell, data files and a first Home page built (draft copy, unverified prices). Next: follow `docs/EXECUTION_PLAN.md`, one step and one gate at a time; check step statuses first.

## 1. The project in five lines

- **Business:** The New Dewata Cafe ("Seafood Restaurant & Bar"), Jl. Pantai Kedonganan No.1100, Kedonganan, Kuta, Badung, Bali. Open **daily 10:00 to 23:00**. WhatsApp **+62 819 9911 7551** (`wa.me/6281999117551`).
- **Goal:** more qualified WhatsApp leads, more closings, more profit and free cash flow for the owner. The site is a sales tool, not a brochure.
- **Main market:** **domestic Indonesian tour groups visiting Bali, especially from Java**; then agents and guides, domestic couples and families, then international guests. Bahasa Indonesia and English, **adaptive to the visitor's device language**.
- **Biggest risk:** trust. Google rating is **4.2 from 70 reviews** (2026-12-08), with recurring low-star complaints (hygiene, food quality, driver-steered guests, generic owner replies). See `docs/reference/google-reviews-analysis.md` §11.
- **Domains:** `dewatacafe.com` (bought 2026-12-05 at Hostinger, DNS on Cloudflare, attached to the Worker `newdewatacafe`; see `docs/DEPLOY.md`). Indexing is on since 2026-12-07 (`PUBLIC_INDEXABLE=true` in Cloudflare). Old site `thenewdewatacafe.com` is still controlled by the previous developer.

## 2. Reading order (do this before building anything)

| # | File | Why |
|---|---|---|
| 1 | `docs/README.md` | Index and which file is the source of truth |
| 2 | `docs/PRD.md` | Purpose, audience, scope, risks, **open questions** |
| 3 | `docs/EXECUTION_PLAN.md` | **The steps and gates; find your current step** |
| 4 | `docs/CONTENT_MANIFEST.md` | **What to display on each page, and what never to display** |
| 5 | `docs/QUALITY_BAR.md` | No-AI-slop standard and release checklist |
| 6 | `docs/COPYWRITING.md` | How all text is written (honest outcome selling) |
| 7 | `docs/WHATSAPP_FUNNEL.md` | The booking form and structured WhatsApp message |
| 8 | `docs/MARKET_STRATEGY.md` | Who we sell to; group and guide journey |
| 9 | `docs/BUILD_SPEC.md` | Page-by-page build detail |
| 10 | `docs/ASSETS.md` | Images, logo, Unsplash placeholders |
| 11 | `docs/READINESS.md` | What is ready and what blocks execution |
| 12 | `docs/reference/*` | **Facts**: `image-inventory.md` (real images: tiers, consent flags), `business-facts.md`, `menu-and-pricing.md`, `google-reviews-analysis.md`, `videos.md` (YouTube embeds), `old-site-audit.md`, `client-content.md` |
| 13 | `docs/SEO_STATUS.md`, `docs/SEO_RESEARCH.md`, `docs/seo-research/` | **SEO done / not done checklist and the keyword research data (read before any SEO or title/copy change)** |
| 14 | `docs/ANALYTICS.md` | Event dictionary, GA4/GTM/Search Console setup, lead reconciliation |
| 15 | `docs/I18N_COVERAGE.md` | **Which pages and texts are translated, known language gaps, how to check (`scripts/check-i18n.py`)** |
| 16 | `docs/EVALUATION_LOG.md`, `docs/GEO_AI_RECOMMENDATION.md` | **Baseline, hypotheses and re-evaluation routine; how AI assistants pick a restaurant. Add a dated row to the evaluation log each session** |
| 17 | `docs/MEASUREMENT.md` (organic and paid funnel, baseline, gaps), `docs/GOOGLE_ADS.md`, `docs/ads/weekly-log.csv` | **Google Ads keywords, settings, decisions and weekly results (read before any ads change)** |
| — | `docs/PRIORITIES.md`, `docs/IMPROVEMENT_MENU.md`, `docs/SEO_KEYWORDS.md`, `docs/BACKLOG.md`, `docs/CHANGELOG.md` | Prioritisation, full idea list, keyword hypotheses, later work, decisions log |

**Work order:** display first (design, UI, copy, images, WhatsApp flow), **SEO and GEO afterwards**. Do not start SEO or GEO work during the display phase beyond cheap basics (clean HTML, titles, canonical, correct NAP, fast loading).

## 3. Stack

Astro 7 (static) · React 19 islands only when needed · Tailwind CSS 4 · shadcn/ui (Radix, preset `bbVKEbY`, style `radix-maia`) · HugeIcons · TypeScript. Deploy target: **Cloudflare Workers**. Node 24 is installed (project needs >= 22.23.4).

Commands: `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm run format`.

## 4. Hard rules

1. **Do not change the shadcn theme/preset.** Black/neutral, locked by the client. Never re-run `shadcn init`, edit color tokens in `src/styles/global.css`, or swap fonts. Add components with `npx shadcn@latest add <component>`. Warmth comes from photography. The logo and menu red stay inside those images only.
2. **Never invent business facts.** Use only `docs/reference/`. Anything marked **[TBD]** stays a visible placeholder (a `TODO` comment and a safe fallback) and is reported. Never make up reviews, ratings, testimonials, awards, guarantees, discounts or scarcity.
3. **Prices:** IDR format `Rp 1.700.000`, always with "+17% tax & service". All menu data lives in `src/data/menu.ts`; pages, WhatsApp messages and JSON-LD read from it. Never hardcode a price in a component. Entries not confirmed by the owner carry `verified: false`; production must not show them (see `CONTENT_MANIFEST.md` §3).
4. **NAP:** use the canonical contact block in `docs/reference/business-facts.md` §0 (address, WhatsApp and phone formats, links, hours) everywhere (footer, `/maps`, JSON-LD, meta). "Jimbaran Bay" is the marketing area name in copy.
5. **Mobile first.** Check 375 px and 1280 px. The WhatsApp action must be reachable without scrolling on every page (sticky mobile bar).
6. **WhatsApp first.** The owner rarely checks email, so: no contact or newsletter forms, no email field in the booking form, no email in schema, and no email notifications as part of any flow. Alerts and reports for the owner go through WhatsApp (see `docs/WHATSAPP_FUNNEL.md` §6b). **Everything goes to WhatsApp** through the structured booking form (or the quick-chat link) in `docs/WHATSAPP_FUNNEL.md`. Exception, decided by Weida 2026-12-12: the address `newdewatacafebali@gmail.com` (`mailto:`) and the GoFood link are shown in the footer, contact page and links page, values in `src/data/site.ts`. Exception, decided by Weida 2026-12-09: the restaurant's **WeChat QR** for Chinese-speaking guests (footer in every language, large card on the Chinese contact page); bookings still go through the form to WhatsApp. The form builds the message in the browser. No backend, no stored guest data, no personal data in analytics.
7. **Publish only what the client confirmed.** Unconfirmed Google attributes and group facts (capacity, bus parking, halal, alcohol, prayer room, deposit, cancellation) are never claimed. See the ⛔ list in `CONTENT_MANIFEST.md` §10.
8. **Scope: website only.** No blog, no Sanity/CMS, no backend or database for now. Content lives in typed files under `src/data/`. Weida decides what from `docs/IMPROVEMENT_MENU.md` is built.
9. **Images:** while real photos are missing, use Unsplash API placeholders per `docs/ASSETS.md` §1b (`placeholder: true`, credits kept, key only in `.env`, never committed, never in client code). Every placeholder must be replaced before launch. No AI-generated food or people.
10. **Reviews:** quote verbatim with source, original language and translation, with permission where possible. Never cherry-pick misleadingly, hide the 4.1 rating, count duplicates twice, or use affiliated reviews as proof. Never claim "fresh", "clean", "hygienic" or "best" in our own voice.
11. **Language:** adaptive to device language (ID/EN), each language at its own URL with `hreflang` and `x-default`, manual switch remembered, crawlers never redirected away; fallback Indonesian [confirm].
12. **Secrets:** never commit `.env`, tokens or keys; `.gitignore` already covers them.

## 5. Required tooling workflow

**Docs: always Context7.** Before writing or changing code that uses any library (Astro, React, Tailwind, shadcn/ui, Radix, HugeIcons, Cloudflare/Wrangler, Unsplash API...), look up current docs with the Context7 MCP (`resolve-library-id`, then `query-docs`). This stack is newer than training data. Do not guess APIs. If Context7 has no answer, say so and use the official docs.

**Deploy: Cloudflare MCP and Workers.** Use the Cloudflare MCP (`mcp__plugin_cloudflare_cloudflare__*`: `search`, `execute`, `docs`) to inspect real account state before changing config. Use the `cloudflare:wrangler`, `cloudflare:workers-best-practices` and `cloudflare:web-perf` skills. Look up the current Astro-on-Cloudflare setup first. **Confirm with Weida before any deploy, DNS change or other outward-facing action.** No domain purchases or DNS changes through the browser.

**Design: Taste Skills Global** (in `~/.agents/skills`): **`shadcn-taste` first** (works inside the locked theme), plus `design-taste-frontend` and `high-end-visual-design` for quality, `cro-copywriting` for conversion copy, `full-output-enforcement` so output is never truncated. `minimalist-ui`, `gpt-taste`, `image-to-code`, `brandkit` are optional and must not override the locked theme, the performance budget or the image rules. Run `design-review` after each page. Premium beachfront-dinner feel, photography-led, generous space, strong hierarchy, not a SaaS template. Check at phone and desktop widths, AA contrast, visible focus, `prefers-reduced-motion`.

**Browser:** Weida allows controlling Chrome for research and testing. Open a new tab, close it when done, never buy, post or change accounts.

**Other skills:** `local-seo-copy-auditor`, `seo-leads`, `id-bali-fnb-seo-audit` (later, SEO phase), `publish-readiness-auditor` before launch.

## 6. How to run a session

1. Read this file, then the docs above. State **which step** of `EXECUTION_PLAN.md` you are on and its gate.
2. Do **one step**. Do not skip ahead or merge steps. Stop at the gate and wait for approval.
3. Pull every fact from `docs/reference/` and every block from `CONTENT_MANIFEST.md`. If something is missing, add a marked placeholder.
4. Verify APIs in Context7. Build the smallest working slice and look at it in a browser at 375 px and 1280 px (take screenshots; if it looks like a template, redo it).
5. Run `npm run typecheck`, `npm run lint` (and `npm run build` when relevant). Report results honestly.
6. Update the step status in `docs/EXECUTION_PLAN.md`, add an entry to `docs/CHANGELOG.md` (done, decisions, problems), put new ideas in `docs/BACKLOG.md`.
7. Final message: what is done, what is placeholder, what is blocked, the **"Needs from client"** list, and the next step.

## 7. Code conventions

- Pages in `src/pages/`, layout in `src/layouts/main.astro`, React islands only for interactive parts (menu tabs, lightbox, booking form).
- Data in `src/data/` (typed): `site.ts`, `menu.ts`, `reviews.ts`, `gallery.ts`, `faq.ts`, and i18n strings. No inline UI text or facts in components.
- Images in `src/assets/` (organised per `docs/ASSETS.md` §4) with responsive sizes, AVIF/WebP, `alt` per language.
- Alias `@/` maps to `src/`. Follow ESLint and Prettier config in the repo.
- No dead code, no template leftovers (default README text, "Astro App").

## 8. When something is missing

If the docs say [TBD] (photos, logo vector, group facts, menu choice, social links, hosting), build with a marked placeholder and list it under "Needs from client". Do not fill it with plausible text. If a decision is needed from Weida, ask once and clearly, with a recommendation.
