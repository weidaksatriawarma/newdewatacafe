# IMPROVEMENT_MENU — Everything We Could Do (Weida Decides)

The website is delivered as a **bonus**, so there is no cap here: this is the **full menu** of improvements that can bring the owner more customers, more closings and more profit. Weida decides which to do, which to skip, and which belong in the contract scope.

This list is deliberately long. It is **not a plan**. The plan is `EXECUTION_PLAN.md` (display first) and `PRIORITIES.md` (order). Pick items here, then move them there.

> I have not seen the contract. Wherever the contract limits SEO or keyword work, treat everything marked **Bonus** below as outside it until you decide.

## Current constraints (decided 2026-12-05)

| Constraint | Meaning | What we do instead |
|---|---|---|
| **No blog** (for now) | No blog section, no recurring articles | Fixed landing pages, FAQ, and guide-style static pages (these are pages, not a blog; your call if even those are off) |
| **No Sanity / no CMS** (for now) | No headless CMS, no editing UI for the owner | Typed data files in the repo (`src/data/`); a developer updates prices and copy; the owner sends changes by WhatsApp. Cloudflare deploy in minutes |
| Static site on Cloudflare Workers | No server, no database, no accounts | Form builds the WhatsApp message in the browser; no leads stored |
| Locked black/neutral shadcn theme | No re-theme | Photography and layout carry the style |

Items needing a blog or CMS are listed in §P as **Later** so nothing is lost.

## How to read the tables

- **Impact** H/M/L on customers or profit. **Effort** S (hours), M (days), L (weeks).
- **Where:** `Site` = built into the website · `GBP` = Google Business Profile · `Off` = off-site work · `Owner` = owner must do/provide · `Ops` = how the restaurant runs.
- **Needs blog/CMS:** Y means blocked by the constraints above.
- **Decision:** ☐ Do · ☐ Later · ☐ No (Weida ticks).
- Facts and claims about search engines and AI systems change often. **Verify current guidance before acting** (use Context7 and official docs); nothing here promises rankings.

---

## A. Website conversion (the page must close the visitor)

| ID | Improvement | Impact | Effort | Where | Blog/CMS | Decision |
|---|---|---|---|---|---|---|
| A1 | Structured WhatsApp booking form (all CTAs) with ref code | H | M | Site | N | ☐ |
| A2 | Domestic tour-group form variant (origin city, bus count, budget per pax, DP/invoice) | H | M | Site | N | ☐ |
| A3 | Quick-chat link for questions and "today's seafood price" | M | S | Site | N | ☐ |
| A4 | Sticky mobile bar: WhatsApp · Call · Directions | H | S | Site | N | ☐ |
| A5 | Group-size selector (10/20/30/50/100+) that shows per-person price and recommended set | H | M | Site | N | ☐ |
| A6 | Price estimator: guests × set × 17% → total range (clearly marked "estimate", sent in the message) | H | M | Site | N | ☐ |
| A7 | Indonesian-first group landing page | H | M | Site | N | ☐ |
| A8 | Real prices as text (not images) on every package | H | S | Site | N | ☐ |
| A9 | Proposal one-pager: print/PDF-friendly page or downloadable file the coordinator forwards to the boss | H | M | Site | N | ☐ |
| A10 | "Rundown rombongan" sample timeline (arrive 17:30, sunset, dinner, show, depart) as content | M | S | Site | N | ☐ |
| A11 | Sample group menu pages for 20 / 50 / 100 guests | H | M | Site | N | ☐ |
| A12 | FAQ accordion (price, capacity, bus parking, payment, vegetarian, show, cancellation) | H | S | Site | N | ☐ |
| A13 | Trust strip near every CTA: Google rating, 1 quote, payment logos | M | S | Site | N | ☐ |
| A14 | Group photo gallery (real groups) with captions by group type | H | S | Site | N | ☐ |
| A15 | Video section (real clips of grill, dance, sunset, group table), lazy loaded | M | M | Site | N | ☐ |
| A16 | Language switch ID/EN preserving page and package | M | S | Site | N | ☐ |
| A17 | Smart prefill: package and occasion from the page the visitor came from | M | S | Site | N | ☐ |
| A18 | Returning-visitor reminder ("Continue your booking") using local-only state | L | S | Site | N | ☐ |
| A19 | Click-to-call and WhatsApp fallback if the form fails | M | S | Site | N | ☐ |
| A20 | Calendar helper: show high-season dates (June–Aug, Dec) with "book 2–3 days ahead" | M | S | Site | N | ☐ |
| A21 | Printable QR page: "Scan to book" for flyers, agents, GBP, tables | M | S | Site | N | ☐ |
| A22 | Thank-you screen after WhatsApp send: what happens next, expected reply time, add-to-calendar file | M | S | Site | N | ☐ |
| A23 | Exit-intent or scroll-depth soft prompt to chat (no pop-up spam) | L | S | Site | N | ☐ |
| A24 | A/B testing on hero, form length, CTA text (Cloudflare-friendly, no heavy scripts) | H | M | Site | N | ☐ |

## B. On-page SEO (can be done on the site; no blog needed)

| ID | Improvement | Impact | Effort | Where | Blog/CMS | Decision |
|---|---|---|---|---|---|---|
| B1 | Keyword map: each page owns a cluster (see `SEO_KEYWORDS.md`) | H | S | Site | N | ☐ |
| B2 | Unique title and meta description per page and language | H | S | Site | N | ☐ |
| B3 | One H1 per page with the main intent; logical H2/H3 | H | S | Site | N | ☐ |
| B4 | Descriptive URLs in Indonesian and English | M | S | Site | N | ☐ |
| B5 | Internal linking: home ↔ packages ↔ group page ↔ maps ↔ agent page | M | S | Site | N | ☐ |
| B6 | Image alt text and filenames in both languages | M | S | Site | N | ☐ |
| B7 | Breadcrumbs with schema on inner pages | L | S | Site | N | ☐ |
| B8 | Open Graph / Twitter images per page (1200×630) | M | S | Site | N | ☐ |
| B9 | Content depth on money pages (real details, not filler) | H | M | Site | N | ☐ |
| B10 | Hreflang between ID and EN pages | M | S | Site | N | ☐ |
| B11 | Canonical URLs, no duplicate content between languages | M | S | Site | N | ☐ |
| B12 | Search-intent pages: "makan malam rombongan Jimbaran", "paket dinner seafood Jimbaran", "tempat makan study tour Bali", "gathering kantor di Jimbaran", "dinner group Jimbaran", "sunset dinner Jimbaran" (one real page per intent, no thin clones) | H | M-L | Site | N* | ☐ |
| B13 | Occasion pages: birthday, wedding party, gala/welcome dinner, family reunion, company outing, study tour | H | L | Site | N* | ☐ |
| B14 | "Menu Jimbaran" and "harga paket" text pages (prices as text, schema) | H | M | Site | N | ☐ |
| B15 | City-origin landing pages for Java ("Dinner untuk rombongan dari Surabaya / Jakarta / Bandung / Semarang / Yogyakarta"): real helpful content, not doorway copies | M | M | Site | N* | ☐ |

\* Static pages are allowed; they are not a blog. Avoid thin or duplicated pages that could look like spam. Verify current search-engine guidance before building many.

## C. Technical SEO and performance

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| C1 | `sitemap.xml` and `robots.txt` | H | S | Site | ☐ |
| C2 | Google Search Console + Bing Webmaster Tools verified; sitemap submitted | H | S | Off | ☐ |
| C3 | Core Web Vitals pass (LCP < 2.5 s, CLS, INP); Lighthouse mobile ≥ 90 | H | M | Site | ☐ |
| C4 | Image pipeline: AVIF/WebP, responsive sizes, preloaded hero | H | S | Site | ☐ |
| C5 | Cloudflare caching headers, compression, HTTP/3 (verify via Cloudflare MCP/docs) | M | S | Site | ☐ |
| C6 | 301 redirects from `thenewdewatacafe.com` and URL map from old pages | H | S | Site | ☐ |
| C7 | Custom 404 with search and WhatsApp CTA | L | S | Site | ☐ |
| C8 | Security headers, HTTPS only, HSTS | M | S | Site | ☐ |
| C9 | Structured data validation in CI (build fails on invalid JSON-LD) | M | M | Site | ☐ |
| C10 | Accessibility fixes (also helps SEO and conversion) | M | M | Site | ☐ |
| C11 | Font strategy: self-hosted, subsetted, `font-display` | M | S | Site | ☐ |
| C12 | Third-party script budget (analytics, map) with click-to-load map | M | S | Site | ☐ |
| C13 | Monitoring: uptime check, Search Console alerts, broken-link scan | M | S | Ops | ☐ |

## D. Structured data (schema.org)

| ID | Improvement | Impact | Effort | Decision |
|---|---|---|---|---|
| D1 | `Restaurant` (name, address, geo -8.761704/115.169840, hours daily 10:00–23:00, phone, cuisine, price range, payment, `hasMap`, `sameAs`, logo, image) | H | S | ☐ |
| D2 | `Menu` / `MenuItem` / `Offer` from `menu.ts` (prices as numbers, IDR) | H | M | ☐ |
| D3 | `FAQPage` on pages with real FAQs (eligibility for rich results may be limited; still useful for machines) | M | S | ☐ |
| D4 | `AggregateRating` only if it matches live Google data | M | S | ☐ |
| D5 | `BreadcrumbList`, `WebSite`, `Organization` with correct name/logo | M | S | ☐ |
| D6 | `Event` markup for the recurring dance show (if the owner confirms schedule) | L | S | ☐ |
| D7 | `VideoObject` for embedded clips | L | S | ☐ |

## E. Google Business Profile and Maps (often the biggest local lever)

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| E1 | Add website `https://dewatacafe.com` (listing has none) | H | S | GBP | ☐ |
| E2 | Hours daily 10:00–23:00; special hours for holidays | H | S | GBP | ☐ |
| E3 | Correct categories (primary + secondary, e.g. seafood restaurant; confirm available ones) | H | S | GBP | ☐ |
| E4 | Trim and correct attributes (remove doubtful ones: hearing loop, multi-storey car park, dogs inside, unverified items) | M | S | GBP | ☐ |
| E5 | Add menu with prices to GBP; products/services for group packages | H | M | GBP | ☐ |
| E6 | Upload 30+ real photos and short videos; group dinners, show, sunset, food, entrance, parking | H | M | GBP | ☐ |
| E7 | Weekly posts (offers, events, groups, show) | M | M | GBP | ☐ |
| E8 | Seed Q&A with real questions and answers (price, group size, parking, payment) | M | S | GBP | ☐ |
| E9 | Messaging/WhatsApp link and booking link (UTM-tagged) | H | S | GBP | ☐ |
| E10 | Review request program: QR at tables, WhatsApp message after visit, staff script | H | M | GBP/Ops | ☐ |
| E11 | Reply to every review in Indonesian or English; address negatives politely | H | S | GBP | ☐ |
| E12 | Business description with keywords written naturally | M | S | GBP | ☐ |
| E13 | Verify NAP matches site and all listings; use Plus Code and coordinates correctly | H | S | GBP/Off | ☐ |
| E14 | Local rank tracking for a keyword grid around Jimbaran/Kedonganan [tools to verify] | M | M | Off | ☐ |
| E15 | Cover photo and logo (needs vector and square logo) | M | S | GBP | ☐ |
| E16 | Check for duplicate listings and suggest edits for wrong data | M | S | GBP | ☐ |

## F. Generative Engine Optimization (GEO): being quoted by AI answers

Practice is young and changes fast. Treat these as hypotheses and measure. Verify current guidance before acting.

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| F1 | One **entity page** (About) with plain-text facts: who, where, since when [TBD], hours, price range, capacity [TBD], services, how to book | H | S | Site | ☐ |
| F2 | **Answer-style FAQ**: direct, complete sentences for questions AI is asked ("Where to have a group dinner in Jimbaran?", "How much is seafood dinner in Jimbaran?", "Best time for sunset dinner Jimbaran?") | H | M | Site | ☐ |
| F3 | Prices, hours, address as **visible HTML text**, not images or PDFs only | H | S | Site | ☐ |
| F4 | Consistent facts across site, GBP, socials, directories, reviews | H | M | All | ☐ |
| F5 | Allow reputable AI crawlers in `robots.txt` unless the owner says otherwise [verify current bot names and policy] | M | S | Site | ☐ |
| F6 | `llms.txt` summary file (optional, unproven; cheap) | L | S | Site | ☐ |
| F7 | Clear, quotable summary blocks at the top of key pages (2–3 sentences with facts) | M | S | Site | ☐ |
| F8 | Third-party mentions: tour blogs, travel agents, local press, directories, Wikipedia-style listings where legit | H | L | Off | ☐ |
| F9 | Review volume and recency on Google, TripAdvisor | H | M | GBP/Off | ☐ |
| F10 | Comparison honesty page: "Pilih paket berdasarkan jumlah rombongan" (helpful decision content) | M | M | Site | ☐ |
| F11 | Periodic checks: ask ChatGPT, Gemini, Perplexity, Google AI the target questions; log whether we appear and who does | M | S | Ops | ☐ |
| F12 | Data freshness: "updated on" dates, current-year labels, quick price update process | M | S | Site/Ops | ☐ |
| F13 | Multilingual coverage (ID/EN, later more) so AI in those languages finds facts | M | M | Site | ☐ |
| F14 | Author/owner credibility info (who runs it) if the owner agrees | L | S | Site | ☐ |

## G. Off-site: citations, links, reputation

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| G1 | TripAdvisor listing claimed and complete | H | S | Off | ☐ |
| G2 | Instagram, Facebook, TikTok, YouTube profiles consistent (name, address, link) | H | M | Off | ☐ |
| G3 | Local and Bali directories, Indonesian restaurant directories, Apple Maps, Bing Places | M | M | Off | ☐ |
| G4 | Travel booking and experience marketplaces where groups look for dinner [owner chooses] | H | M | Off | ☐ |
| G5 | Tour agent and travel organizer partnerships (Java and Bali), referral terms | H | L | Off/Owner | ☐ |
| G6 | Hotels and villas in Jimbaran/Kuta: concierge flyers and QR | M | M | Off | ☐ |
| G7 | Local links: Bali tourism associations, event organizers, wedding planners | M | M | Off | ☐ |
| G8 | Influencer and food creator visits (Java audience), with disclosure | M | M | Off | ☐ |
| G9 | Press and travel-writer outreach with a good story (sunset + show + groups) | M | L | Off | ☐ |
| G10 | Partnerships with Bali tour operators for dinner stops | H | M | Off | ☐ |
| G11 | Corporate and institutional outreach in Java (HR, event, school, instansi) | H | L | Off/Owner | ☐ |
| G12 | Community/associations (alumni, arisan, komunitas, gereja, masjid groups) outreach | M | L | Off/Owner | ☐ |

## H. Social, video and creative

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| H1 | Photo shoot session for hero, set plates, group tables, show (see `ASSETS.md`) | H | M | Owner | ☐ |
| H2 | Short vertical videos (10–20 s) for IG Reels, TikTok, YouTube Shorts | H | M | Off | ☐ |
| H3 | Group testimonials on video (with permission) | H | M | Off | ☐ |
| H4 | Behind the grill content; chef intro; "how big is a 40-person table" | M | M | Off | ☐ |
| H5 | Posting rhythm and captions in Indonesian aimed at Java groups | M | M | Off | ☐ |
| H6 | Link-in-bio page pointing to the WhatsApp form | M | S | Site | ☐ |
| H7 | Repurpose site FAQ answers into short posts | L | S | Off | ☐ |

## I. Paid acquisition (optional test)

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| I1 | Google Ads (search) for group-dinner intents, geo-targeted to Java (and Bali for in-trip travelers) | M-H | M | Off | ☐ |
| I2 | Meta ads (IG/Facebook) to Java audiences: tour planners, office admins, family organizers | M-H | M | Off | ☐ |
| I3 | Google Business Profile ads / local campaigns [verify availability] | M | M | GBP | ☐ |
| I4 | Retargeting website visitors | M | M | Off | ☐ |
| I5 | Conversion tracking on `whatsapp_send_click`; cost per lead per channel | H | M | Site | ☐ |
| I6 | Landing pages per ad group (reuse group page variants) | M | M | Site | ☐ |

## J. Reviews and reputation

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| J1 | QR code cards at tables and in the bill folder (link to Google review) | H | S | Ops | ☐ |
| J2 | Post-visit WhatsApp message with review link (owner sends, with consent) | H | S | Ops | ☐ |
| J3 | Staff script: ask for the review at the right moment | M | S | Ops | ☐ |
| J4 | Collect testimonials with photo/video from group coordinators | H | M | Ops | ☐ |
| J5 | Showcase real reviews on the site (consent; verbatim) | M | S | Site | ☐ |
| J6 | Reputation monitoring (Google, TripAdvisor, socials) with alerts | M | S | Ops | ☐ |
| J7 | Service recovery process for complaints (reply and fix) | M | S | Ops | ☐ |

## K. Profit and cash-flow levers (restaurant side, inform the site)

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| K1 | Clear price ladder by group size; feature the best-margin set honestly | H | S | Owner/Site | ☐ |
| K2 | Upsell menu: drinks package, decoration, birthday cake, MC/show extras, tour combo, transport | H | M | Owner | ☐ |
| K3 | Deposit (DP) policy for groups and high season; payment via transfer or QRIS | H | S | Owner | ☐ |
| K4 | Off-peak and weekday offers (owner-set, real) to fill slow nights | M | M | Owner | ☐ |
| K5 | Early-bird or advance-booking incentive for groups [owner decision] | M | S | Owner | ☐ |
| K6 | Agent rate sheet and commission/driver-guide terms | H | M | Owner | ☐ |
| K7 | Minimum spend or group menu minimums | M | S | Owner | ☐ |
| K8 | Capacity planning and shifts for large groups | M | M | Ops | ☐ |
| K9 | Track margin by set and promote the winners | H | M | Owner | ☐ |
| K10 | Repeat-booking program: past groups re-contacted next season (with consent) | H | S | Ops | ☐ |
| K11 | Corporate invoice/receipt readiness | M | S | Ops | ☐ |
| K12 | Seasonal calendar (Java school holidays, long weekends, Lebaran travel, year-end) to time promotions [verify dates yearly] | H | S | Owner | ☐ |

## L. Analytics and measurement

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| L1 | Privacy-friendly analytics (e.g. Cloudflare Web Analytics or GA4; owner chooses) | H | S | Site | ☐ |
| L2 | Events: CTA clicks, form steps, WhatsApp send, call, directions (no personal data) | H | M | Site | ☐ |
| L3 | Source tracking: UTM on GBP, social, agents, ads, QR codes | H | S | Site | ☐ |
| L4 | Monthly lead log with ref code, outcome, covers, spend, origin city, group type | H | S | Ops | ☐ |
| L5 | Funnel report each month (visits → clicks → sends → closes → ticket) | H | M | Ops | ☐ |
| L6 | Search Console keyword and page review each month (alerts go to Weida; summary to the owner by WhatsApp) | M | S | Off | ☐ |
| L7 | Heatmaps/session replay [check privacy and consent] | L | M | Site | ☐ |
| L8 | Dashboard (Looker Studio or simple sheet) | M | M | Off | ☐ |

## M. International (secondary market)

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| M1 | Complete natural English site; same offers | M | M | Site | ☐ |
| M2 | English FAQ and GEO answers ("best sunset dinner Jimbaran", "group dinner Jimbaran for tour groups") | M | M | Site | ☐ |
| M3 | TripAdvisor and Google review growth from foreign guests | M | M | GBP/Off | ☐ |
| M4 | Hotel and travel-desk partnerships for foreign tourists | M | M | Off | ☐ |
| M5 | Add languages by guest data (Chinese, Russian, Korean, others) | M | L | Site | ☐ |
| M6 | International payment acceptance clarity (cards accepted) | L | S | Site | ☐ |
| M7 | Currency hint (approximate USD/AUD) with clear "IDR is the price" disclaimer | L | S | Site | ☐ |

## N. WhatsApp operations (the close happens here)

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| N1 | WhatsApp Business profile: address, hours, website, catalog | H | S | Owner | ☐ |
| N2 | Quick replies for confirm, group menu, DP, directions, sold-out alternatives | H | S | Owner | ☐ |
| N3 | Labels pipeline: New / Hot / Quoted / DP paid / Confirmed / Done | H | S | Owner | ☐ |
| N4 | Reply-time target and coverage 10:00–23:00 | H | S | Owner | ☐ |
| N5 | Proposal PDF template the owner can send in one tap | H | M | Owner | ☐ |
| N6 | Reminder message the day before and arrival guide (map, parking, time) | M | S | Owner | ☐ |
| N7 | Post-visit thank-you and review request | H | S | Owner | ☐ |
| N8 | Separate number or manager for large groups [if needed] | M | S | Owner | ☐ |

## O. Brand and trust assets

| ID | Improvement | Impact | Effort | Decision |
|---|---|---|---|---|
| O1 | Vector logo plus white version; favicon | M | S | ☐ |
| O2 | Consistent visual style across site, GBP, socials, flyers | M | M | ☐ |
| O3 | Updated menu design (printed and digital) aligned with the site | M | M | ☐ |
| O4 | Group proposal and agent rate sheet designed in brand style | H | M | ☐ |
| O5 | Staff uniforms/welcome moments for photos (word-of-mouth moments) | L | M | ☐ |
| O6 | "Photo spot" at the venue so groups post and tag | M | S | ☐ |

## Q. Reputation recovery (added after reading the low-star reviews)

| ID | Improvement | Impact | Effort | Where | Decision |
|---|---|---|---|---|---|
| Q1 | Specific, personal reply to every low review (what happened, what changed, invite back); then ask the guest to update the review | H | S | GBP | ☐ |
| Q2 | Operations fixes: sealed bottled water offered, bathroom and kitchen routine, calamari and fry quality, staff service briefing | H | M | Ops | ☐ |
| Q3 | Driver and guide policy: no steering, honest expectations, written seating confirmation on WhatsApp, commission rules | H | S | Owner | ☐ |
| Q4 | Review request flow aimed at satisfied guests (QR, WhatsApp) to rebalance the rating honestly | H | M | Ops | ☐ |
| Q5 | Read TripAdvisor reviews and answer them too | M | S | Off | ☐ |
| Q6 | Report policy-violating reviews (fake, not a customer, abusive) through Google's process; never ask for removal of honest ones | M | S | GBP | ☐ |
| Q7 | Show on the site what guests can expect, including price math and the 17% charge, so the bill is no surprise | H | S | Site | ☐ |
| Q8 | Optional transparency page: how we keep the kitchen clean, water policy, group service rules (only what is true) | M | S | Site | ☐ |
| Q9 | Remove or disclose any affiliated review (the builder-named review) | M | S | GBP | ☐ |
| Q10 | Mystery-guest check or staff walk-through before peak groups | M | S | Ops | ☐ |

## P. Later (blocked by current constraints: needs blog or CMS)

| ID | Improvement | Needs | Notes |
|---|---|---|---|
| P1 | Blog/guides with regular posts (Bali travel tips for Java groups, sunset times, Jimbaran guide) | Blog | High long-term SEO/GEO value; requires recurring content effort. Partial substitute: a few static guide pages (B12, B15) |
| P2 | Sanity CMS so the owner or staff edit menus, prices, copy | CMS | Substitute now: typed data files edited by Weida, deployed to Cloudflare |
| P3 | Owner-editable promotions and banners | CMS | Substitute: owner sends text; Weida updates |
| P4 | Dynamic review feed | Backend/API | Substitute: reviews curated in `reviews.ts` |
| P5 | Online deposit payment | Backend/payment gateway | Out of v1 scope |
| P6 | Availability calendar | Backend | Out of v1 scope |
| P7 | Lead dashboard stored in a database | Backend | Substitute: owner lead log + analytics events |
| P8 | Broadcast lists | Tooling/consent | **WhatsApp only** (email is not used); WhatsApp Business broadcast is owner-side now |

## Weida's decision summary (fill in)

| Group | Do now | Later | No |
|---|---|---|---|
| A. Conversion | | | |
| B. On-page SEO | | | |
| C. Technical | | | |
| D. Schema | | | |
| E. GBP/Maps | | | |
| F. GEO | | | |
| G. Off-site | | | |
| H. Social/video | | | |
| I. Paid | | | |
| J. Reviews | | | |
| K. Profit levers | | | |
| L. Analytics | | | |
| M. International | | | |
| N. WhatsApp ops | | | |
| O. Brand | | | |

After deciding, move the chosen items into `EXECUTION_PLAN.md` steps or `PRIORITIES.md` tiers and log the decision in `CHANGELOG.md`.
