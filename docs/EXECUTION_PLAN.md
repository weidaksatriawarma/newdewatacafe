# EXECUTION_PLAN — Step by Step, One Gate at a Time

We build in small steps. Each step has **inputs, a task, an output, and a gate**. A step is not finished until the gate is passed (the owner or Weida approves). AI never starts the next step on its own and never skips a gate. This is how we keep quality high and avoid generic, rushed output.

**Priorities:** within and between steps, follow `PRIORITIES.md` (low effort, high impact first). **Market:** domestic groups from Java come first (`MARKET_STRATEGY.md`), so the Indonesian version and group page lead, not follow. Treat Step 10 (Indonesian) as built **alongside** Steps 5 to 9, not at the end.

**Scope limits:** website only, **no blog, no Sanity/CMS** (content in `src/data/`). The wider improvement list is `IMPROVEMENT_MENU.md`; Weida decides what is added.

**Order:** design direction → UI shell → copy → images → pages → WhatsApp flow → polish and QA → deploy → (later) SEO → GEO.

**Rule for every step:** read the docs listed in "Context", verify library APIs with Context7, design with the `shadcn-taste` skill, follow `QUALITY_BAR.md`, and report what is done, what is placeholder, and what is blocked.

**Status legend:** ⬜ not started · 🟨 in progress · ✅ approved · ⛔ blocked

---

## Step 0: Documentation ✅ (this phase)

PRD, copywriting guide, WhatsApp funnel, build spec, references, quality bar, asset plan, changelog, backlog.
**Gate:** Weida reads and approves the docs; open questions that block Step 1 are answered (see §Blockers).

## Step 1: Design direction ✅ (Apple-minimal chosen by Weida, see `DESIGN.md`)

| | |
|---|---|
| **Context** | PRD §4, §9; `COPYWRITING.md` §1, §7; `QUALITY_BAR.md`; `ASSETS.md`; `old-site-audit.md` |
| **Task** | Define the look inside the locked black/neutral shadcn theme: type scale, spacing rhythm, grid, image treatment, section patterns, motion rules, button and card styles, the WhatsApp CTA treatment. Produce 2 to 3 distinct hero + packages directions as design shots (HTML or screenshots) for comparison |
| **Skills** | `shadcn-taste`, `design-consultation`, `design-shotgun`, `frontend-design` |
| **Output** | `docs/DESIGN.md` (decisions, tokens in use, patterns, do and don't), chosen direction |
| **Gate** | Weida picks one direction. The owner sees it on a phone-sized mock |

## Step 2: Real assets collected ⬜ (runs in parallel with Step 1)

| | |
|---|---|
| **Context** | `ASSETS.md`, `old-site-audit.md` |
| **Task** | Get the originals from the client: logo (vector), photos, videos, menu files. Download reusable files from the old site into a project assets folder. Check quality, rights, orientation |
| **Output** | `src/assets/` organized and named; asset inventory updated in `ASSETS.md` with status per item |
| **Gate** | Hero image and at least 6 gallery images are good enough to ship, or we agree on a photo shoot |

## Step 2b: Placeholder images ⬜ (before Step 6)

| | |
|---|---|
| **Context** | `ASSETS.md` §1b |
| **Task** | With Weida's Unsplash Access Key, run a small script to find candidate placeholders per slot, Weida picks, store in `src/data` with `placeholder: true` and credit |
| **Output** | Candidate review file and filled image data; no key committed |
| **Gate** | Weida approves the placeholder set. Reminder: all placeholders must be swapped before Step 12 |

## Step 3: UI shell 🟨 (header, footer, sticky bar, i18n routes built; awaiting review)

| | |
|---|---|
| **Context** | `DESIGN.md`, `BUILD_SPEC.md` (Global elements) |
| **Task** | Layout, header, footer, sticky mobile CTA bar, language switch, base components from shadcn (Button, Card, Tabs, Sheet, Dialog, Accordion), typography and spacing utilities. No real content yet beyond placeholders |
| **Output** | Working shell at 375 px and 1280 px, `npm run typecheck` and `lint` pass |
| **Gate** | Weida reviews the shell in the browser |

## Step 4: Data files 🟨 (site, menu [all verified:false], gallery, i18n created; reviews.ts, faq.ts, videos.ts pending)

| | |
|---|---|
| **Context** | `reference/*` |
| **Task** | Create `src/data/site.ts`, `menu.ts`, `reviews.ts`, `gallery.ts` from the reference files. Mark every [TBD] as `null` with a comment |
| **Output** | Typed data, no UI |
| **Gate** | Weida checks prices and facts against the reference; **client verifies prices** |

## Step 5: Copywriting ⬜

| | |
|---|---|
| **Context** | `COPYWRITING.md`, `reference/*`, `DESIGN.md` |
| **Task** | Write all page copy in English first, then Indonesian: hero options, offer blocks, package cards, why-us, how-to-book, FAQ, group page, About, Maps, microcopy, WhatsApp texts. Give 2 hero headline options |
| **Output** | `docs/COPY.md` (one place for approved copy, EN and ID side by side, with a status per block), later moved into `src/data` |
| **Gate** | Weida and the owner approve the copy. **Anything about guarantees or bonuses needs owner sign-off** |

## Step 6: Home page 🟨 (first minimal version in dev at `/` and `/en/`; copy still draft, hero photo 1440px)

Compose Home from shell + data + approved copy + real images. Hero → offer → packages → proof → why us → how to book → final CTA.
**Gate:** reviewed at phone and desktop widths; `design-review` run; Weida approves.

## Step 7: Packages page 🟨 (built from menu.ts, all entries still verified:false)

Group-size ladder, sets, full menu tabs, "ask today's price" seafood block. Prices from `menu.ts` only.
**Gate:** price check against reference; owner confirms which menu is current (PRD open question 18).

## Step 8: WhatsApp booking flow 🟨 (form on /reserve builds the message with ref code and source line; not yet tested on real phones or by the owner)

Build the form island and messages per `WHATSAPP_FUNNEL.md`, wired to every CTA. Test on iOS Safari and Android Chrome.
**Gate:** the owner receives 3 real test messages on his WhatsApp and confirms the format is useful.

## Step 9: Remaining pages 🟨 (built in ID + EN: Group, About, Map, Gallery, Reviews, Privacy, 404; awaiting review)

Maps (embed in `business-facts.md` §D), Group Dinner, About, Reservation, 404. English first.
**Gate:** each page approved on its own.

## Step 10: Languages: Indonesian + English, adaptive ⬜

Both versions at their own URLs with the same prices and facts, written natively (not word for word). **Auto-detect the visitor's device language** and send first-time visitors to the matching version (ID or EN; fallback Indonesian [confirm]). Choice is remembered and a visible switch always works.

Implementation notes (verify current APIs with Context7 / Cloudflare docs before building): options are (a) a Cloudflare Worker reading the `Accept-Language` header on the first request to `/` and redirecting, or (b) client-side detection with `navigator.language` and `localStorage`. Never redirect search-engine crawlers away from a language; give each language its own crawlable URL, `hreflang` and `x-default`. Test with browser language set to ID, EN and another.
**Gate:** an Indonesian speaker (owner or staff) reads the ID version; detection tested on phone and desktop.

## Step 11: Polish and QA ⬜

Performance (LCP < 2.5 s, Lighthouse mobile ≥ 90), accessibility (AA), responsive checks, broken-link check, image optimization, form edge cases, `publish-readiness-auditor`.
**Gate:** checklist in `QUALITY_BAR.md` §6 fully ticked, issues logged in `CHANGELOG.md`.

## Step 12: Deploy ⬜

Cloudflare Workers via the Cloudflare MCP and Wrangler. **`dewatacafe.com` is not bought yet (Weida will buy it later), so deploy first to a Cloudflare preview URL**, attach the domain when it exists. **The old domain `thenewdewatacafe.com` is still held by the previous developer, so no 301 or edit is possible until the owner regains control** (open question 30). **Confirm with the user before any deploy or DNS change.**
**Gate:** live site checked on a real phone; WhatsApp flow tested live.

## Step 13: Measure ⬜

Analytics events live, owner monthly lead log started, baseline recorded. Review after 2 to 4 weeks.
**Gate:** first funnel numbers reviewed; improvements logged in `BACKLOG.md`.

## Later: SEO, then GEO (see `BACKLOG.md`)

Only after the display is live and converting.

---

## Context every build session must load

`CLAUDE.md` (auto) → `docs/PRD.md` → this file → **`docs/CONTENT_MANIFEST.md`** → `QUALITY_BAR.md` → `COPYWRITING.md` → `WHATSAPP_FUNNEL.md` → `docs/reference/*`. The manifest says what each page shows and what is forbidden; the reference files hold the facts.

## How a working session runs (for AI and humans)

1. Read `CLAUDE.md`, then the docs named under the step's "Context".
2. State which step and which gate you are on. Do **one step**, not several.
3. Look up APIs in Context7. Never guess syntax for Astro 7, Tailwind 4, shadcn CLI 4, Cloudflare tooling.
4. Make the smallest working slice, check it in a browser at 375 px and 1280 px.
5. Run `npm run typecheck` and `npm run lint`.
6. Report: done, placeholders, blocked, questions. Update the step's status here and add an entry to `CHANGELOG.md`.
7. Stop at the gate. Wait for approval.

## Blockers to clear first

| Needed for | Item |
|---|---|
| Step 1 | Weida's taste calls, mood references the owner likes |
| Step 2 | Photos and videos, logo original |
| Step 4 | Which menu is current (flyers vs printed), tax on flyers, group size per set |
| Step 5 | Guarantees, deposit rule, reply time, owner's tone |
| Step 8 | WhatsApp Business setup, reply process |
| Step 12 | Hosting and DNS access |
