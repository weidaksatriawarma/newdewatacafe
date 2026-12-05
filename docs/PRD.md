# PRD — The New Dewata Cafe Website

| | |
|---|---|
| **Version** | 0.2 (restructured 2026-12-05) |
| **Status** | Planning. Documentation only, no build started |
| **Owner** | Client: The New Dewata Cafe · Builder: Weida (with Claude Code) |
| **History** | See [`CHANGELOG.md`](CHANGELOG.md) |
| **Improvement ideas** | See [`BACKLOG.md`](BACKLOG.md) |

**Document map** (read in this order)

| File | Purpose |
|---|---|
| `CLAUDE.md` (repo root) | Rules and tooling for AI sessions |
| `docs/PRD.md` (this file) | Why we are building, for whom, scope, phases, requirements |
| `docs/COPYWRITING.md` | How all copy is written (outcome selling, Hormozi-style) |
| `docs/MARKET_STRATEGY.md` | **Target market: domestic tour groups (Java first), then agents, then international.** Buyer, journey, channels |
| `docs/IMPROVEMENT_MENU.md` | **Everything we could do** (SEO, GEO, GBP, conversion, off-site, ops), with a decision column for Weida |
| `docs/SEO_KEYWORDS.md` | Keyword map by intent and page (hypotheses to validate, Indonesian first) |
| `docs/reference/google-reviews-analysis.md` | Voice of customer from Google reviews: themes, confirmations, risks, review rules |
| `docs/CONTENT_MANIFEST.md` | **What every page must display and what must never be displayed**, with sources and status |
| `docs/READINESS.md` | **What is ready, what blocks execution, and what we need from Weida and the owner** |
| `docs/PRIORITIES.md` | **What to do first: low effort, high impact → high effort**, tiered |
| `docs/WHATSAPP_FUNNEL.md` | WhatsApp booking form, structured messages, lead filtering, owner handoff, measurement |
| `docs/BUILD_SPEC.md` | What each page must display, page by page |
| `docs/reference/business-facts.md` | Address, phone, Google Maps data, Google attributes |
| `docs/reference/menu-and-pricing.md` | Every set, menu item and price |
| `docs/reference/client-content.md` | Original client copy and old site structure |
| `docs/reference/old-site-audit.md` | Audit of thenewdewatacafe.com: findings, reusable assets, payment logos |
| `docs/CHANGELOG.md` | What was decided and when, and why |
| `docs/BACKLOG.md` | What to improve next, including SEO and GEO |

Items marked **[TBD]** are missing client info. Never invent them.

---

## 1. Purpose

The New Dewata Cafe is a beachfront seafood restaurant on Jimbaran Bay, Bali (domain: **dewatacafe.com**). The website exists to **put more qualified guests at the owner's tables, with more profit and more free cash flow each month.**

The site does this by turning visitors into **WhatsApp conversations**, and WhatsApp conversations into **closed reservations** (+62 819 9911 7551). It is a sales tool, not a brochure.

### 1.0 Confirmed quick facts

- **Hours:** open every day, **10:00 to 23:00** (owner, 2026-12-05)
- **Address, phone, coordinates, Maps embed and short link, rating snapshot:** `reference/business-facts.md`
- **Payments seen on old site:** BNI, BRI, JCB, Mastercard, QRIS, Visa
- **Menus:** two sets exist (printed in-restaurant menu and the old site's flyers with per-person sets). Which is current is open question 18.

### 1.1 How the website makes money

Revenue comes from covers × average ticket. The site attacks each lever:

| Lever | What the site does | Where |
|---|---|---|
| **More leads** | Be found (Maps, local SEO, GEO), then make WhatsApp one tap away | Phase 2+, sticky CTA bar |
| **Win domestic groups (main market)** | Indonesian-first group page, per-pax ladder, group form, proposal one-pager, agent page | Group page, B2B page (`MARKET_STRATEGY.md`) |
| **Higher close rate** | Show real prices, proof and a clear next step so guests commit fast | Packages, reviews, FAQ |
| **Higher average ticket** | Lead with the best-value sets, groups, decoration, drinks and tour combos | Package cards, upsell lines |
| **Bigger groups** | Group dinners (family, company, birthday, wedding, gala) are the most valuable booking | Group page |
| **Fill slow nights** | Sunset-timed offers and off-peak reasons to book | Backlog |
| **Repeat and referral** | Review requests, tour-agent B2B page | Backlog |
| **Lower cost to serve** | Answer common questions on the page so staff spend less time in chat | FAQ, pre-filled messages |

Free cash flow improves when deposits and bookings come earlier (confirmed ahead, not walk-in luck), when groups book in advance, and when the ticket per table rises. **We cannot promise revenue numbers.** We measure the funnel (§5) and improve it.

## 2. Phases (display first, then discovery)

The client direction: **build the display first** (design, UI, copywriting), **then** SEO and generative engine optimization (GEO). A beautiful, converting page first means traffic that arrives later is not wasted.

| Phase | Focus | Outcome |
|---|---|---|
| **0. Documentation** (now) | PRD, copywriting guide, build spec, reference data | AI and humans share one context |
| **1. Display** | Design, UI, copy, menu and packages, WhatsApp flow, deploy to Cloudflare Workers | A site that converts the visitors the business already gets |
| **2. Conversion polish** | Real photos, Indonesian version, reviews, FAQ, analytics events | Measured WhatsApp leads |
| **3. Local SEO** | Google Business Profile alignment, schema, local pages, citations | More Maps and local-search leads |
| **4. GEO** | Make the business easy for AI answers (ChatGPT, Gemini, Perplexity, Google AI) to cite | Mentioned in "best dinner in Jimbaran" answers |
| **5. Scale** | Event pages, blog, tour-agent B2B, optional CMS | Group and partner revenue |

SEO and GEO work stays in [`BACKLOG.md`](BACKLOG.md) until Phase 1 is done. In Phase 1 we only do the **cheap basics** that never hurt later: clean HTML, titles, canonical, correct address and phone, fast loading.

## 3. Audience

> **Owner direction (2026-12-05):** main market = **domestic Indonesian groups on tour in Bali, especially from Java**; international guests are a secondary extra. Full detail in `MARKET_STRATEGY.md`. The tables below are ordered accordingly.

| Priority | Segment | Wants | Language |
|---|---|---|---|
| **1 (main)** | **Domestic tour groups**, especially from Java: travel groups, study tours, company gatherings, institutions, family and community groups | One place for the whole group: per-person price, capacity, bus parking, set menu, show, easy payment, one WhatsApp conversation | Bahasa Indonesia |
| **2** | **Tour agents and organizers** (B2B, Java and Bali) | Group rates, reliability, a person to talk to, a sheet to forward | Indonesian / English |
| **3** | Domestic couples and families | A memorable sunset dinner at a fair price | Bahasa Indonesia |
| **4 (extra)** | **International guests** (couples, groups; Australia, Uzbekistan and more per reviews) | A romantic or group sunset dinner, trust, English info | English |

Traffic is mostly mobile, from Google Search, Google Maps, and tour-agent referrals. **Design mobile-first.**

## 4. Product Principles

1. **Outcome first.** Sell the evening (sunset, sea, dance, a stress-free night) not the kitchen. See `COPYWRITING.md`.
2. **WhatsApp only, never email.** The owner rarely checks email; every lead, quote, alert and report goes through WhatsApp (`WHATSAPP_FUNNEL.md` §1b, §6b).
2b. **One action.** Every screen leads to WhatsApp, through a short structured form so the owner receives qualified, ready-to-close leads (`WHATSAPP_FUNNEL.md`).
3. **Show the price.** Real set prices with "+17% tax & service" build trust and filter time-wasters.
4. **Proof over claims.** Real Google rating (4.1 from 68, snapshot), real reviews, real photos. Nothing invented.
5. **Honest and specific.** No fake scarcity, fake guarantees or made-up numbers.
6. **Fast and light.** Static site, optimized images, Cloudflare edge.
7. **Locked look.** Black/neutral shadcn preset stays. Photography brings the warmth.

## 5. Goals and Success Metrics

Primary conversion: **WhatsApp click**. Secondary: call tap, directions tap.

| Funnel step | Metric | Source | Baseline | Target |
|---|---|---|---|---|
| Visit | Sessions, by source (Maps, organic, direct, referral) | Analytics | [TBD] | [TBD] |
| Interest | Package views, scroll to prices | Analytics | [TBD] | [TBD] |
| **Lead** | `whatsapp_click`, `call_click`, `directions_click` | Analytics events | [TBD] | Grow month over month |
| Qualified | Chats with date + guests + package | Owner log | [TBD] | [TBD] |
| **Close** | Confirmed reservations from the site | Owner log | [TBD] | [TBD] |
| Value | Average ticket and group size of site bookings | Owner log | [TBD] | [TBD] |
| Cash | Share booked in advance / with deposit | Owner log | [TBD] | [TBD] |

Quality gates: Lighthouse mobile performance ≥ 90, LCP < 2.5 s on 4G.

**Owner action:** keep a simple monthly log (leads, closed, covers, ticket, source: "how did you find us?"). Without it we are guessing.

## 6. Scope

### In scope (Phases 1–2)
- Pages: Home, Packages (with full menu), Maps, Group Dinner landing, About, Reservation (WhatsApp)
- WhatsApp booking form (structured, filtered) feeding a pre-filled message; quick-chat link; sticky mobile bar
- English default, Bahasa Indonesia version
- Menu and prices from one typed data file
- Cloudflare Workers deployment

### Out of scope (v1)
Online payment or deposits, table-availability engine, accounts, delivery or online ordering, any backend storing guest data, **a blog, and Sanity or any CMS (decided 2026-12-05; maybe later, see `IMPROVEMENT_MENU.md` §P)**. Content and prices live in typed data files and are updated by a developer.

## 7. Tech Stack

Astro 7 (static) · React 19 islands · Tailwind CSS 4 · shadcn/ui (Radix, preset `bbVKEbY`, `radix-maia`, black/neutral, **locked**) · HugeIcons · TypeScript · **Cloudflare Workers** for hosting. Content in typed files under `src/data/`. **No CMS and no blog for now**; the data layout keeps a later CMS possible. Always verify library APIs with Context7. Use the Cloudflare MCP for deployment state. See `CLAUDE.md`.

## 8. Information Architecture

| Route | Purpose |
|---|---|
| `/` | Home: outcome hero, offer, packages, proof, how to book |
| `/packages` | All sets and the full menu with WhatsApp CTAs |
| `/group-dinner-jimbaran` | Group landing page (family, company, birthday, wedding, gala) |
| `/about` | The place, the show, the events |
| `/maps` | Map, directions, hours, getting there |
| `/reservation` | WhatsApp reservation helper |

Languages: **adaptive to the visitor's device language (Weida, 2026-12-05)**: Indonesian and English versions, each at its own URL (`/` or `/id/` for ID, `/en/` for EN; final layout set at Step 1), detected on first visit with a manual language switch that is remembered, `hreflang` incl. `x-default`, and no forced redirect for search crawlers. Details in `EXECUTION_PLAN.md` Step 10. Fallback when the device language is neither: Indonesian (main market) [confirm].

## 9. Requirements by Area

Details per page live in `BUILD_SPEC.md`. Summary:

- **Offer and copy:** `COPYWRITING.md` is mandatory for all text.
- **Packages and prices:** from `reference/menu-and-pricing.md`; every price shows "+17% tax & service".
- **Conversion:** all CTAs go to WhatsApp. Sticky WhatsApp / Call / Directions bar on mobile. A short booking form builds a structured message (name, occasion, date, time, guests, package, extras, notes, ref code) so the owner gets filtered, high-quality leads. See `WHATSAPP_FUNNEL.md`.
- **Design:** premium beachfront-dinner feel, photography-led, strong hierarchy, generous space, designed with the `shadcn-taste` skill inside the locked theme. Balinese motifs used sparingly and respectfully.
- **Accessibility:** WCAG AA, visible focus, alt text, reduced-motion respected.
- **Performance:** responsive AVIF/WebP images, lazy-load below the fold, no render-blocking third-party scripts.
- **Privacy:** no PII stored; consent banner only if analytics needs it.
- **Truthfulness:** only client-confirmed claims (Google attributes marked ⚠ in `business-facts.md` stay off the site until confirmed).

## 10. Risks and Dependencies

| Risk | Impact | Mitigation |
|---|---|---|
| No real photos yet | Weak conversion; the site relies on imagery | Request originals first; placeholders marked; no stock food |
| Prices read from photos | Wrong price shown | Client verifies `menu-and-pricing.md` before launch |
| Address mismatch (site vs Maps) | Local SEO and trust hit | One canonical address everywhere (see facts file) |
| Rating 4.1 / 68 | Weaker proof than competitors | Show real reviews and photos; plan a review-collection flow |
| Owner replies slowly on WhatsApp | Leads lost after the click | Reply-time target and quick-reply templates (backlog) |
| Aggressive sales copy overpromises | Complaints, bad reviews | `COPYWRITING.md` honesty rules |
| **Recurring low-star reviews** (hygiene, food quality, driver-steered guests, generic owner replies) | Visitors check Maps before our site and distrust us; more traffic can worsen reviews | Owner operations fixes first, proper review replies, honest copy, guide programme with clear rules (`reference/google-reviews-analysis.md` §11) |
| Unconfirmed claims (accessibility, pets, parking) | Guest harm | Publish only after client confirms |

## 11. Needs from the Client

Logo file · dish, venue, sunset, dance and event photos · Google Maps URL and place ID · full weekly hours · group size per set · drinks, a la carte seafood and dessert menus · payment logos · social links · permission to publish reviews · confirmation of ⚠ attributes · hosting and domain access · analytics choice · decision on guarantees or bonuses (see copywriting §6).

## 12. Open Questions

| # | Question | Needed by |
|---|---|---|
| 1 | ~~Default language~~ **Resolved (Weida): language adapts to the visitor's device/browser language**, with a manual switch. Still to confirm: fallback language when the device language is not ID or EN (recommended: Indonesian), and tone ("Anda" vs casual) | Phase 1 |
| 2 | Where is dewatacafe.com hosted; should `TheNewDewataCafe.com` 301 to it? | Deploy |
| 3 | Publish prices publicly? (Printed menu has prices, so likely yes) | Phase 1 |
| 4 | Is the group-dinner article existing content to migrate, or new? | Phase 2 |
| 5 | ~~Which payment logos?~~ **Resolved (owner image):** QRIS, BNI, BRI, JCB, Visa, Mastercard. Still ask: cash, bank transfer, deposit for groups | Phase 1 |
| 6 | Add Chinese, Russian, Korean later? | Backlog |
| 7 | Is lunch or brunch really served? | Phase 1 |
| 8 | Which accessibility, pet and parking claims are true? | Phase 1 |
| 9 | Alcohol at beach tables? Drink packages for groups? | Phase 1 |
| 10 | Guests per Family Set and per printed Set A–D? (Flyer sets already state guests) | Phase 1 |
| 11 | Are prices fixed all year, including high season? Do lobster quantities vary by weight? | Phase 1 |
| 12 | Other sets (couple, kids, gala, tour combo)? | Phase 2 |
| 13 | Is 17% always added? Show an all-in estimate? | Phase 1 |
| 14 | ~~Is "Special Menu 2026" the Family Sets?~~ **Resolved:** it is the Set Favorit / Couple / Web flyers (menu reference §F) | done |
| 15 | Can we offer any guarantee, bonus or deposit rule? (copywriting §6) | Phase 1 |
| 16 | Typical WhatsApp reply time and who answers? | Phase 2 |
| 17 | Current monthly bookings, covers and ticket (baseline)? | Phase 2 |
| 18 | **Which menu is current:** the old flyers (Favorit from Rp 125k, Couple 350k, Web 650k/1.75M) or the printed menu (Sets D to A, Family Sets)? Both? | Phase 1 |
| 19 | Do the flyer prices include the 17% tax and service? | Phase 1 |
| 20 | **Images received (85): confirm the business owns or may use all of them, and which guests consented to appear; send originals at 2000px+ (see `reference/image-inventory.md`)**. Instagram (`@newdewatacafe_`) and YouTube are known; Only TripAdvisor is still unknown (YouTube, Instagram, TikTok and Facebook are known). Gallery images (about 11) owned and good enough? Originals? **YouTube: 5 Shorts supplied on the business's own channel (`reference/videos.md`); still confirm music licence and review videos #2, #3, #5** | Phase 1 |
| 21 | Prices for a la carte live seafood (per kg) and are they shown or "ask today's price"? | Phase 1 |
| 22 | Reply-time commitment, who answers, WhatsApp Business setup, deposit rules (see `WHATSAPP_FUNNEL.md` §9) | Phase 1 |
| 23 | Group facts: max group size, bus parking, halal and alcohol policy, prayer room, deposit, cancellation, agent and driver terms (`MARKET_STRATEGY.md` §8) | Phase 1 |
| 24 | Teal "Set Menu's" flyers (Rp 200k, 250k/pax, 350k, 450k): per person or per set? Include 17%? Names? (`menu-and-pricing.md` §G) | Phase 1 |
| 25 | Which of the three menu sources (green flyers, teal flyers, printed menu) is current and goes on the site? | Phase 1 |
| 26 | Is Unsplash placeholder usage acceptable until real photos arrive (all swapped before launch)? **Recorded as accepted** by Weida 2026-12-05 | done |
| 27 | Paste the 1 to 3 star Google reviews and the full text of cut-off ones; owner permission to quote reviews and to use his first name (`google-reviews-analysis.md` §10) | Phase 1 |
| 28 | A review from a profile with the site builder's name exists (5 days old). Keep, remove, or replace with real guest reviews? | Phase 1 |
| 29 | Owner response to the low-star review pattern: water bottles, bathroom, kitchen, calamari/chips quality, staff briefing, driver commission and seating promises, lunch service (`google-reviews-analysis.md` §11) | Before any traffic push |
| 30 | **Domain control:** `dewatacafe.com` will be bought later by Weida; `thenewdewatacafe.com` and its WordPress site are still held by the previous developer. How and when does the owner get control back (registrar access, hosting, WordPress export)? | Step 12 |
