# BACKLOG — What to Improve Next

Ideas and later phases. **The ranked, tiered order of work lives in `PRIORITIES.md`; this file is the longer idea list.** Main market: domestic groups from Java (`MARKET_STRATEGY.md`). **Display comes first** (see `EXECUTION_PLAN.md`). Items here are not scheduled until the display is live and the funnel is measured. Move an item into `EXECUTION_PLAN.md` when it gets a step and a gate. Record what we learn in `CHANGELOG.md`.

Impact: H / M / L · Effort: S / M / L

## A. Conversion (after launch, measure first)

| Idea | Impact | Effort | Notes |
|---|---|---|---|
| A/B test short vs long booking form | H | M | Quality vs quantity of leads; see `WHATSAPP_FUNNEL.md` §1 |
| A/B test hero headline (2 to 3 options from copy step) | H | S | |
| Featured-set highlight test (which set is "most booked") | M | S | Needs owner margin and demand data |
| Group-size selector ("for 2 / 4 / 10 / more") | H | M | Fits the flyer ladder |
| Lead tag (Hot / Warm / Group) in the message | M | S | `WHATSAPP_FUNNEL.md` §5 |
| Deposit or prepay flow for groups and high season | H | M | Improves cash flow; owner decision needed |
| WhatsApp Business setup: labels, quick replies, away message, catalog | H | S | Owner-side |
| Reply-time promise on the site | M | S | Only after the owner commits |
| Exit-intent or return-visitor reminder to book | L | M | Be careful with tone |
| Seasonal and off-peak offers (honest, owner-set) | M | M | Fill slow nights |

## B. Local SEO (Phase 3)

| Item | Impact | Effort |
|---|---|---|
| Add website `https://dewatacafe.com` to the Google Business Profile (listing has none) | H | S |
| Align NAP everywhere (site, GBP, TripAdvisor, socials) to the canonical address | H | S |
| `Restaurant` JSON-LD: name, address, geo (-8.761704, 115.169840), hours (daily 10:00 to 23:00), phone, cuisine, price range, `sameAs`, `hasMap`, payment, `acceptsReservations`. `aggregateRating` only with live data | H | S |
| Titles and descriptions per page and language | H | S |
| Review-collection flow (QR at table, short link, WhatsApp request after visit); reply to every review | H | M |
| GBP posts and photos weekly; Q&A seeded with real answers | M | S |
| UTM on the GBP website link | M | S |
| Local landing pages (e.g. seafood dinner Jimbaran, sunset dinner Kedonganan, group dinner Jimbaran) with real content | M | M |
| Citations: TripAdvisor, Instagram, Facebook, TikTok, local directories | M | M |
| `sitemap.xml`, `robots.txt`, canonicals, `hreflang`, OG images | M | S |
| 301 redirects from `thenewdewatacafe.com` | H | S |
| Core Web Vitals monitoring | M | S |

Skills to use then: `seo-leads`, `id-bali-fnb-seo-audit`, `local-seo-copy-auditor`.

## C. Generative Engine Optimization / GEO (Phase 4)

Make the business easy for AI answers (ChatGPT, Gemini, Perplexity, Google AI Overviews) to find, trust and quote. Verify current best practice with Context7 and current docs before acting; this area changes fast.

| Item | Impact | Effort |
|---|---|---|
| Clear, factual **entity page**: who, where, hours, prices, menu, how to book, in plain HTML text | H | S |
| FAQ block answering real questions in full sentences (price, sunset time, groups, transport, vegetarian, payment, parking) | H | M |
| Consistent facts across site, GBP, socials, reviews (AI cross-checks) | H | M |
| Structured data (Restaurant, Menu, FAQPage, Offer) valid and matching page text | M | S |
| `llms.txt` and crawler-friendly pages; check `robots.txt` does not block AI crawlers we want [verify standards] | M | S |
| Comparison and "best for" content that is honest and specific (best time for sunset, group dinner tips) | M | M |
| Third-party mentions: tour blogs, agents, travel sites, reviews | H | L |
| Track whether AI answers mention the restaurant (periodic prompts and notes) | M | S |

## D. Content and growth (Phase 5)

| Idea | Impact | Effort |
|---|---|---|
| Event pages: wedding, birthday, gala and welcome dinner | H | M |
| Tour-agent B2B page with group terms, commission, contact | H | M |
| ~~Blog or tips~~ **Deferred: no blog for now.** Use static guide pages if approved | M | M |
| Bahasa Indonesia local pages for domestic guests | M | M |
| More languages (Chinese, Russian, Korean, others by guest mix) | M | M |
| Short videos (sunset, grill, dance) for site and socials | M | M |
| Email or WhatsApp broadcast list for repeat guests (with consent) | M | M |
| ~~CMS (Sanity)~~ **Deferred: no CMS for now** | M | M |
| Online menu QR for tables | L | S |

## E. Operations and measurement

| Idea | Impact | Effort |
|---|---|---|
| Monthly lead log template (Ref, reply time, outcome, covers, spend, source) | H | S |
| Dashboard of the funnel: clicks → form → sends → closes → ticket | H | M |
| Review analysis every quarter (what guests praise and complain about; fix the site copy and ops) | M | S |
| Free-cash-flow levers review: advance bookings, deposits, average ticket, group share, off-peak fill | H | S |

## F. Technical debt and hygiene

- Replace template `README.md` with a real one
- Add `src/data` type tests for menu totals and price format
- Image pipeline check and cache headers on Cloudflare
- Uptime check and error alert
- Accessibility audit with real screen readers
- Revisit the locked theme only if the owner asks

## G. Retrospective prompts (fill after each phase)

- What did we plan that we did not do, and why?
- What took longer than expected?
- Which assumptions turned out wrong? (log in `CHANGELOG.md`)
- What would we do differently next time?

## G. Added 2026-12-16 (partners, origin cities, payment)

| Idea | Impact | Effort | Notes |
|---|---|---|---|
| Per-origin landing pages for Java coordinators (Surabaya, Jakarta, Bandung, Semarang, Jogja) | M-H | M | Test one first; confirm demand in Keyword Planner |
| Agent and guide scan-to-book card (QR with source tag) | M | S | Lets the lead sheet show which partner sent the guest |
| Partner terms block on `/agent` and `/guide` (commission, driver and guide meal, minimum group) | H | S | Only after the owner decides |
| Online DP wording on every page that says "50% when you book" | M | S | Needs the English string changed in 6 locale files, or a new key |
| Rate sheet PDF for agents, sent on WhatsApp | H | M | Owner confirms prices and terms |
| Partner page in the other 6 languages (Chinese, Korean, Russian agents) | L | M | Only if agents from those markets write to us |
