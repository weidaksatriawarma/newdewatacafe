# SEO_RESEARCH: keyword and market research log (2026-12-05)

**Purpose:** a complete, dated record of the SEO, GEO (generative engine optimisation) and local-SEO research done for The New Dewata Cafe, so any later session (human or AI) knows what was measured, how, what it means, what was applied, and what to redo. Companion files: `docs/SEO_STATUS.md` (done / not done checklist), `docs/seo-research/README.md` (raw files and how to re-run), `docs/seo-research/keywords-master.csv` (curated keyword table), `docs/SEO_KEYWORDS.md` (original hypotheses).

Language scope: **Indonesian first, English second** (CLAUDE.md §1). All numbers below are a snapshot of 2026-12-05 and must be refreshed at launch and every ~30 days.

---

## 1. Tools used (all free) and what each gave

| Tool | How it was used | Result quality | Notes for the next session |
|---|---|---|---|
| **Google Autocomplete** (`suggestqueries.google.com`, hl/gl `id`/`id` and `en`/`us`) | `scripts/autocomplete-harvest.py`: 48 Indonesian and 46 English seeds, each expanded with a to z and 13 question or modifier words | 1,673 rows (1,546 unique) ID, 1,132 rows (898 unique) EN. Raw TSV in `docs/seo-research/raw/` | Works from a terminal. `fetch()` from inside a browser tab fails (blocked) and background tabs throttle timers. Keep about 8 requests per second |
| **Google Keyword Planner** (Weida's existing Ads account, no campaign, location Indonesia, language Indonesian) | "Discover new keywords", two runs with 8 and 10 seed keywords (10 is the seed limit), sorted by average monthly searches | **Volume ranges only** (0 to 10, 10 to 100, 100 to 1K, 1K to 10K) because no campaign is running. Competition and top-of-page bid range included | The page text cannot be read with `get_page_text`; use zoom screenshots. English volume needs the language set to English. Do not create campaigns or spend money without Weida's explicit yes |
| **Google Trends** (Indonesia and worldwide, 5 years and 12 months) | Comparisons, rising related queries, interest by subregion | Good for shape and geography, not absolute volume. Many queries show "not enough data" | Read `document.body.innerText` for the related-queries text |
| **Google Search results** (hl=id gl=id, location Jimbaran) | "makan malam rombongan jimbaran", "paket seafood jimbaran harga": AI Overview, local pack, organic results, People Also Ask | Direct view of who wins and what AI Overview says | No captcha was hit at this volume. Do not automate this at scale |
| **Google Maps search** | "seafood restaurant Jimbaran": names, ratings, review counts, price label | Competitor benchmark (section 5) | Scroll the left list, not the map, to load more |
| **Own codebase review** | Checked canonical, OG, JSON-LD, sitemap, robots | Found none existed (now added) | |

Not used yet (free and worth trying later): Google Search Console, Bing Webmaster Tools, Google Business Profile Insights (owner), PageSpeed Insights and Lighthouse, Rich Results Test and Schema Markup Validator, Cloudflare Web Analytics, YouTube / Instagram / TikTok search suggestions, TripAdvisor competitor pages, Google "People Also Ask" harvesting, Ubersuggest or Keyword Surfer free tiers (need sign-in, ask first).

---

## 2. Demand (Keyword Planner, Indonesia, Indonesian, 12-month average)

| Keyword | Monthly searches | Competition | Meaning |
|---|---|---|---|
| seafood jimbaran | 1K to 10K | Medium | Head term; mostly local intent |
| jimbaran bali seafood, resto seafood jimbaran, seafood jimbaran bay, cafe jimbaran bali | 1K to 10K | Medium | Same family |
| paket makan malam jimbaran | **100 to 1K**, YoY **+900%** | **Low** | Best commercial opportunity found |
| gala dinner jimbaran | 100 to 1K | Medium | Group or company event intent |
| sunset dinner jimbaran, sunset jimbaran | 100 to 1K | Medium | Experience intent |
| seafood kedonganan, kedonganan seafood | 100 to 1K | Medium | Our exact beach area |
| harga makanan di jimbaran bali | 100 to 1K | Low | Price intent; AI answers quote prices |
| dinner jimbaran, dinner jimbaran bali, jimbaran seafood dinner | 100 to 1K | Medium | |
| candle light dinner jimbaran | 10 to 100 | Medium | **Autocomplete shows 39 ID and 53 EN variants**: strong cluster |
| dinner romantis di jimbaran | 10 to 100 | High | |
| paket seafood jimbaran, harga seafood jimbaran, harga makan di jimbaran, makan malam di pantai jimbaran | 10 to 100 | Low to Medium | |
| makan malam rombongan bali, tempat makan rombongan bali, paket makan malam bali, welcome dinner bali, dinner pantai bali | 0 to 10 (no data) | none | **Groups do not search for this as text** |
| makan malam rombongan jimbaran, seafood jimbaran rombongan, study tour bali makan | no data | none | Same |

Top-of-page bid for the head terms is about IDR 2,000 to 6,000 per click (Keyword Planner), so a small Google Ads test would be cheap. **Not started; Weida said ads come later.**

## 3. Search patterns (Autocomplete, classified)

Heuristic classification: `scripts/classify-keywords.py` into `docs/seo-research/keywords-classified-{id,en}.csv` (intent and relevance: `candidate`, `low`, `exclude`).

- Indonesian: 748 candidates, 631 low, 167 excluded. English: 628 candidates, 179 low, 91 excluded.
- Frequent tokens (ID): cafe, pantai, makan, dinner, sunset, kedonganan, restoran, menu, murah, enak, harga, berapa, jam, dekat, candle light, gala, halal, romantis.
- Price questions: "berapa harga makan di jimbaran (bali)", "harga makan di pantai jimbaran", "dinner di jimbaran harga", "harga makan malam di jimbaran bali", "harga paket seafood jimbaran".
- Group and event: "gala dinner (di) jimbaran / pantai jimbaran" (many variants), "bali gala dinner", "bali wedding welcome dinner", "bali corporate event", "bali group dinner".
- Romantic: "candle light dinner jimbaran (beach/bay)", "dinner romantis di jimbaran / pantai bali / bali murah".
- Local: "cafe jimbaran terdekat", "dinner near jimbaran", "seafood near me", "tutup jam berapa", "buka jam berapa".
- Dietary: "jimbaran seafood halal" and "vegetarian" appear. **Halal, alcohol and vegetarian answers are [TBD] with the owner and must not be claimed.**
- **Excluded noise:** "study tour bali" suggestions are almost all students looking for report templates ("contoh laporan study tour bali"), not buyers. Other-city restaurants named "Jimbaran Seafood" (Palembang, Jambi, Solo, Ancol) and cruise, beach-club, hotel and recipe queries.

## 4. Trends findings

- Indonesian interest in "seafood jimbaran" is **almost all inside Bali** (subregion index: Bali 100, Jakarta 3, Banten 2, Jambi 1). People decide **on the spot, near the beach**, so Google Maps, Business Profile, reviews and QR/hotel/driver touchpoints matter more than blog traffic.
- Rising related queries: "seafood near me" (+70%), "makan seafood di jimbaran" (+50%), "jimbaran resto" (+70%), English "live seafood jimbaran" (+250%), "sunset seafood dinner bali" (+100%), "sunset time bali" (+130%).
- Seasonality: peaks around 24 to 25 December and late April to May; steady otherwise. Plan content, offers and (later) ads for Dec, Apr to May, Jun to Aug.
- "gala dinner bali", "paket seafood jimbaran", "makan malam rombongan" show **not enough data** in Trends (too small).
- English worldwide (5 years): "jimbaran seafood" average 47, "bali sunset dinner" 3, "romantic dinner bali" 4, "bali group dinner" 0.

## 5. SERP and competitor benchmark (Google Maps and results, 2026-12-05)

| Business | Rating (reviews) | Price label | Note |
|---|---|---|---|
| Legong Bumbu Bali, Seafood Jimbaran | 4.7 (3,588) | none | **Same street, Jl. Pantai Kedonganan No.22** |
| Bawang Merah Beachfront (Jimbaran Bay Seafood) | 4.6 (4,047) | Rp 250.000+ | Publishes a 235-pax group dinner post |
| Jimbaran Bay Seafood (JBS) | 4.2 (2,644) | Rp 250.000+ | Same street, Jl. Pantai Kedonganan |
| Radja Seafood Cafe Jimbaran | 4.4 (552) | none | |
| Jimbaran Beach Cafe | 4.4 (2,528) | none | |
| Warung The Lima Jimbaran | 4.9 (439) | none | Local pack leader for "makan malam rombongan" |
| Waroeng Kampoeng | 4.5 (4,200) | none | |
| HATIKU Jimbaran | 4.5 (2,600) | Rp 250.000+ | Sponsored |
| The Cuisine Bali | 4.5 (3,500) | none | Has a dedicated "Paket Dinner" page |
| **The New Dewata Cafe (us)** | **4.1 (68)** | none | Biggest gap in the local pack |

Organic results that win the money queries: TripAdvisor lists, Tiket.com, Traveloka, DreamWell, Masaya Trip, seafoodjimbaran.com (price table, groups from 30 pax), paketmakanjimbaran.com (packages from Rp 75.000), cuisinejimbaranseafood.com (package page), jimbaranbayrestaurant.com (group post). **The old site thenewdewatacafe.com ranks too** ("Paket Makan Malam Grup di Jimbaran Bali", "Harga Terkini Paket Makan Malam Dinner di Jimbaran Bali") but belongs to the previous developer.

**AI Overview** appears for both money queries. It quotes per-person price ranges: about Rp 75.000 to 110.000 up to 250.000+ per person for groups, and Rp 85.000 to 150.000 standard up to 225.000 to 450.000+. It lists restaurants with a package and per-person price. Pages with clear per-person prices and tax lines get cited.

## 6. Conclusions (what the data says)

1. Demand is **local and navigational**, decided in Bali. Win with Google Business Profile, Maps ranking, reviews, and short pages that answer one question.
2. **Review gap is the biggest local-pack lever**: 4.1 (68) against 4.2 to 4.9 with hundreds to thousands.
3. **Groups are sold through agents, guides and WhatsApp**, not text search. A group page and an agent page still matter (for AI answers, trust and outreach) but expect little organic volume.
4. **Price transparency** is how competitors and AI answers win. Our sets are Rp 1.1M to 2.5M **per set**; per-person equivalents and guests per set are [TBD] and unverified.
5. **New opportunities not yet built:** candle light and romantic cluster (we have the Dewata Romantic Dinner set and photos), gala and welcome dinner for companies, an events hub. "Paket makan malam jimbaran" has low competition and strong growth.
6. **Domain risk:** the old domain holds ranking for our own brand and group queries. Without a 301 plan the new domain starts from zero (PRD W10).
7. Do **not** target study-tour queries (student homework) or other-city "Jimbaran Seafood" brands.

## 7. Applied to the website (2026-12-05)

- Per-page `<title>` and description in `src/data/i18n.ts` (`seo`, ID and EN), keyword-matched: Home "Sunset Dinner Seafood di Pantai Jimbaran"; Packages "Paket Makan Malam Jimbaran & Harga"; Group "Makan Malam Rombongan & Gala Dinner Jimbaran"; Map "Alamat & Peta Seafood Kedonganan"; FAQ, Agent, Reserve, About, Gallery, Reviews, Contact, Privacy. All 47 to 59 characters, no "terbaik" or "best", no prices in titles.
- New pages: `/faq` (12 short confirmed answers, FAQPage JSON-LD), `/agent` (agents and guides, no commission terms), group page gets a "quick facts" answer block and a group FAQ with FAQPage JSON-LD.
- **`/romantic`** targets the candle light / dinner romantis cluster; **`/events`** targets gala, welcome, birthday and office gathering (built 2026-12-05, ID and EN).
- Technical: canonical, hreflang (page and sitemap), Open Graph and Twitter tags, per-page share images (`public/og/{locale}-{page}.jpg`, from `scripts/make-og.py`), `Restaurant` JSON-LD from `src/data/site.ts` (no email, no self-serving aggregateRating), `robots.txt` (blocks all until `PUBLIC_INDEXABLE=true`; allows AI crawlers when live), sitemap with ID and EN alternates, `llms.txt`, apple-touch-icon.
- Copy rule kept: every answer is at most two lines at 375 px and uses only confirmed facts.

## 8. How to continue (for a future AI session)

1. Read this file, `docs/SEO_STATUS.md`, `docs/SEO_KEYWORDS.md`, `CLAUDE.md` hard rules (no invented facts, no email, WhatsApp only, prices in Rupiah).
2. Refresh data: run `python scripts/autocomplete-harvest.py id` and `en`, then `python scripts/classify-keywords.py`; rerun Keyword Planner seeds from `keywords-master.csv`; re-check Maps ratings.
3. After launch, replace guesses with Search Console queries (impressions, clicks, position) and Business Profile insights. Update `keywords-master.csv` columns `position`, `impressions`, `clicks`.
4. Always look up library docs with Context7 before changing code (user rule).
5. Never claim halal, alcohol, bus parking, capacity, deposit, cancellation, commission or any unconfirmed Google attribute (`CONTENT_MANIFEST.md` §10).
