# EVALUATION_LOG: what we did, what we do now, how we judge it later

Purpose (Weida, 2026-12-16): keep one place to see **what was done in the past, what should be done now, and what to evaluate in the future**. Each work session adds a dated entry. Details of each change stay in `CHANGELOG.md`; open tasks stay in `TODO.md`; this file keeps the **baseline numbers, the hypotheses and the review dates** so results can be compared.

Rule: never overwrite a baseline. Add a new dated row. Mark a guess as a guess.

## 1. Baseline (2026-12-16, before the changes of this session)

| Item | Value | Source / note |
|---|---|---|
| Google rating and reviews | 4.2 from 70 (read 2026-12-08); site said 4.1 from 68 until 2026-12-16 | Maps; `src/data/site.ts` |
| Pages built | 138 (17 page types x 8 languages + 404 + review-qr) | `npm run build` |
| Languages | id, en, zh, ru, ko, fr, ja, hi | `I18N_COVERAGE.md` |
| Phone speed (mobile) | Home 99, Packages 98, Menu 96; accessibility 100, SEO 100 | PageSpeed, 2026-12-08 (`BING_AI_SEARCH.md`) |
| Bing AI Performance | 0 citations | Bing Webmaster Tools, 2026-12-08 |
| Indexing | Indexing allowed since 2026-12-07; Google and Bing indexing requested 2026-12-08; **status not read since** | `TODO.md` |
| Brand search | Old site `thenewdewatacafe.com` led the brand name on 2026-12-08 | `BRAND_SEARCH.md` |
| WhatsApp taps | **Not read yet** (GA4 `generate_lead` exists; taps are not bookings) | `ANALYTICS.md` |
| Lead sheet (date, source, group size, booked, value) | **Does not exist yet** | `LEAD_PLAN.md` |
| AI answers naming us | **Measured 2026-12-16, see §6.1.** ChatGPT (ID group query): named, 2nd. ChatGPT (EN sunset query), Gemini, Perplexity: not named. Copilot, Claude, Grok, Meta AI, DeepSeek: not tested | §6.1 |
| Agent / guide terms | Not decided (commission, driver meal, minimum group); online DP wording only on `/agent` and `/guide` | `TODO.md` 2026-12-16 section |
| Keyword volumes for group and agent terms | **Measured 2026-12-16 in Keyword Planner (Indonesia, Dec 2025 to Nov 2026), see §6.2** | `seo-research/keywords-master.csv` |

## 2. Timeline: what we did

| Date | What | Where it is written |
|---|---|---|
| 2026-12-05 | Docs set, domain bought, first keyword harvest (Autocomplete ID and EN), Keyword Planner ranges | `SEO_RESEARCH.md`, `seo-research/` |
| 2026-12-07 / 08 | Indexing on; 8 languages; Search Console, GA4, Bing Webmaster Tools, IndexNow; speed work; lead plan (Hormozi); privacy | `TODO.md` §2, `BING_AI_SEARCH.md`, `LEAD_PLAN.md` |
| 2026-12-09 | Group-type cards, cross-links, WeChat QR, agent page v1 (generic) | `SEO_STATUS.md`, `WHAT_IS_DONE.md` |
| 2026-12-16 | **This session** (also `/plan` and `/surabaya` answer pages, footer links, 375 px check) (all **uncommitted** at the time of writing; later part: AI tests, Keyword Planner, `/facts` fact sheet, ReserveAction schema, robots, rating 4.2 from 73): `/agent` rewritten and `/guide` added with owner-confirmed facts; rating set to 4.2 from 70; `/events` title and description with "gathering kantor" and "outing kantor"; online DP wording on `/agent` and `/guide`; language audit and `scripts/check-i18n.py`; B2B keyword check; AI-recommendation research and action list; owner questions on partner terms drafted (not sent) | `CHANGELOG.md` 2026-12-16, `I18N_COVERAGE.md`, `GEO_AI_RECOMMENDATION.md`, `TODO.md` |
| 2026-12-24 | Google Ads Search campaign enabled (Rp 100.000/day); no results yet. Review 2027-01-07 | |
| 2026-12-23 | Google Ads prep: consent order fix, one `generate_lead` per click verified, deposit upload conversion, `/mitra/` partner page. Campaign not yet enabled, so no ad results yet | `ANALYTICS.md` §7, `CHANGELOG.md` |
| 2026-12-23 | Pre-ads: keywords, negatives, assets added; `/group/` main photo 3,97 s to 1,28-1,66 s (headless test). Details: `GOOGLE_ADS.md` | |

Research methods used on 2026-12-16 and their limits: Google Autocomplete from the terminal (no volumes), competitor pages and public studies via web search (not our own data), build output and `dist/` checks (no browser look at 375 px and 1280 px yet). The Chrome extension first refused to open tabs (sidebar mode). After Weida connected Brave "Main" (`switch_browser`), Keyword Planner, Google Maps, ChatGPT, Gemini and Perplexity were read. Google Trends and Search Console were not read yet. Side effect: Keyword Planner saved a draft plan "Plan from Dec 16, 2026" in the Google Ads account; ChatGPT saved two chats in Weida's history.

## 3. What to do now (short; full list in `TODO.md`)

1. Weida sends the partner-terms questions to the owner on WhatsApp; owner answers; then `src/data/partner.ts` is filled.
2. Owner decides online DP details and the opening hours (10:00 or 11:00); fix every listing.
3. Look at `/agent`, `/guide`, `/events` at 375 and 1280 px, then commit and deploy (needs Weida's yes).
4. Start the lead sheet; read GA4 and Search Console once to fill the missing baseline rows above.
5. Run the 10-question AI check once to get the AI baseline (see §5).
6. Browser research when the extension works: Keyword Planner for the group, outing and agent terms; Google Trends; Search Console queries; competitor Maps ratings.

## 4. Hypotheses to test (so we can say later whether they were right)

| # | Hypothesis | Why we think so | How we will know | Decide by |
|---|---|---|---|---|
| H1 | Agents and guides bring more closed groups per hour of work than search or ads | Reviews: guides bring guests about 6 times a month; no search demand for B2B terms | Lead sheet "source" column: partner-sourced groups, group size, value | 2027-01-16 |
| H2 | A clear terms page raises the share of agent chats that become bookings | Competitors publish terms; our page publishes confirmed facts | Agent chats started vs booked, before and after terms are filled | 2027-02-16 |
| H3 | Review volume and a complete Google profile raise AI mentions | Norly (Canggu/Ubud), Local Falcon, Yext (see `GEO_AI_RECOMMENDATION.md`) | Monthly 10-question AI check; review count; Bing AI Performance | monthly |
| H7 | Answer pages in guests' words (`/plan`, `/surabaya`, `/facts`) get quoted by AI assistants | First-party pages are the most cited source for factual questions (Yext, SOCi, Norly) | Monthly AI check: do answers quote sunset time, travel time, parking, our URL? Search Console queries for these pages | 2027-02-16 |
| H8 | Translated `/plan` pages bring organic visits in zh, ko, fr, ja, ru for "sunset time" queries | Autocomplete shows these phrases exist in each language | Search Console, queries and countries for `/zh/plan` etc. | 2027-02-16 |
| H4 | Title words "gathering kantor" and "outing kantor" bring `/events` impressions | Autocomplete shows both phrases | Search Console `/events` queries and impressions | 2027-01-16 |
| H5 | Online DP lowers no-shows and brings cash earlier in busy season | Owner can take DP by WhatsApp | DP paid before arrival vs total bookings (lead sheet) in Dec and Jun to Aug | after the next busy season |
| H6 | Rating 4.2 shown honestly does not hurt WhatsApp taps | Rating was already public on Maps | Taps per visitor before and after the change | 2027-01-16 |

## 5. Re-evaluation routine

**Every week (10 minutes):** the table at the end of `TODO.md` (taps, bookings, top source, brand position, reviews).

**Every month, same day:**
1. Search Console: queries and impressions for `/`, `/group`, `/agent`, `/guide`, `/events`; indexed pages. Bing: indexed pages, AI Performance.
2. GA4: `generate_lead` by source (Maps, Google, Instagram, AI assistants, agents).
3. AI check: ask ChatGPT, Gemini, Perplexity, Copilot, Claude and Grok the **same 10 questions** and log who is named, in what position, and the sources cited. Suggested questions (ID and EN): "restoran seafood di Jimbaran untuk makan malam sunset", "makan malam rombongan di Jimbaran", "tempat makan rombongan di Bali untuk bus", "paket seafood Jimbaran harga", "best seafood restaurant Jimbaran sunset", "Jimbaran group dinner for a tour group", "romantic dinner Jimbaran beach", "restoran halal di Jimbaran", "tempat outing kantor Bali makan malam", "Jimbaran seafood price per person".
4. Reviews: count, rating, share from the last 3 months.
5. Lead sheet: leads, booked, group size, value, margin per source.
6. Run `npm run build`, `python scripts/check-i18n.py`, PageSpeed on `/`, `/group`, `/agent`.

**Decision rules:** keep an activity that produced bookings; stop one that produced no lead after 100 days of steady effort; do not change two things on one page in the same week if we want to read the result.

## 6. Results log (fill in; never delete rows)

| Date | Metric | Value | Compared with | Note |
|---|---|---|---|---|
| 2026-12-16 | Baseline | see §1 | | |
| 2026-12-17 | Web search for our phone or WhatsApp number (2 queries, ID and EN) | Only +62 361 704050 found (Vymaps, user-added 2013); official 0819-9911-7551 not returned | | Before the contact Q&A and llms.txt contact section. Re-ask the same questions in ChatGPT, Gemini, Perplexity 2 to 4 weeks after deploy |
| 2026-12-22 | Google Ads landing page built (`/dinner-jimbaran/`), deployed 2026-12-23, no ad spend yet | No ads data yet | | Hypothesis: a one-action page with prices visible brings cheaper bookings than the homepage. After 2 weeks of ads: cost per WhatsApp chat (code `iklan-dinner`) and chats that book |
| | | | | |

### 6.1 AI test baseline, 2026-12-16 (Weida's logged-in accounts, Brave "Main"; one run each, answers vary)

| Assistant | Question | Were we named? | Who was named | Notes |
|---|---|---|---|---|
| ChatGPT (web search) | restoran seafood di Jimbaran untuk makan malam rombongan tour bus | **Yes, 2nd** (after Bawang Merah). For 3 to 5 buses it said we are "more attractive" | Bawang Merah (4.5, 1,579 reviews), us, Made Bagus Cafe, Makan Seafood Jimbaran | Used our site facts: 800 guests, 20 buses, halal, prayer room, dance 19:00, "Rp85 to 450 ribu/pax", FAQ link. Source line "informasi resmi restoran". **Its map card showed our rating as 2.3** (Google shows 4.2) |
| ChatGPT (web search) | best seafood restaurant in Jimbaran Bali for a sunset dinner | **No** | KISIK (AYANA), HATIKU, Bawang Merah, Lia Cafe, Nelayan | Source: Tripadvisor |
| Gemini | restoran seafood di Jimbaran untuk makan malam rombongan tour bus | **No** | Jimbaran Bay Seafood (JBS) 4.2, Bawang Merah 4.6, Legong bumbu Bali 4.7, The Cuisine Bali 4.5, Radja 4.4, Jimbaran Beach Cafe 4.4 | Data from Google Maps (ratings, parking, group packages, accessibility attributes) |
| Perplexity (logged in) | same Indonesian question | **No** | Bawang Merah 4.6 (4,064 reviews), Warung AA, Tepi Pantai Bali 4.3 (4,048), Surya Cafe, JBS 4.2 (2,600), Warung Jimbaran Garden | Sources: jimbaranbayrestaurant.com, nibble.id, traveloka, seafoodjimbaran.com, tripadvisor |

| Meta AI (logged in) | same Indonesian question | **No** | New Furama Seafood (5.0), Kampoeng Seafood (4.0), Bawang Merah, Jimbaran Bay Seafood (4.1), Menega Cafe (4.2), Pandan Sari Cafe (3.8) | Answer is a map list with local results; advice "book 2 to 3 days ahead" |
| Copilot | not tested | n/a | | The logged-in Copilot opened the Microsoft 365 file-search product, no consumer chat found. Try bing.com or copilot.microsoft.com chat in a normal tab |
| Grok (logged in, Fast mode, 2026-12-16) | same Indonesian question | **No** | Bawang Merah (top pick, 250-300 guests), Jukung Bali Seafood, Lia Cafe, Menega, Hatiku, Teba Cafe | Cited 25 sources; quoted group set prices Rp 125.000-350.000 per person and "arrive before 17:30, December sunset about 18:30-18:40" (matches our /plan). Offered to find WhatsApp contacts |
| Claude (claude.ai) | not tested | n/a | | Site is blocked by the browser extension settings |

Reading: when an assistant finds our site it uses our facts well. It does not find us on Gemini and Perplexity, where competitors have thousands of Google reviews (we have 73) and are in listicles and TripAdvisor. This matches the two-doors study (`GEO_AI_RECOMMENDATION.md` §1). Re-run the same four tests monthly; add a column per date.

### 6.2 Keyword Planner, 2026-12-16 (Indonesia, all languages, Dec 2025 to Nov 2026; ranges only because there is no active campaign)

| Keyword | Monthly searches | Competition |
|---|---|---|
| seafood jimbaran | 1K to 10K | Medium (top of page bid IDR 2,121 to 5,882) |
| makan malam jimbaran | 10 to 100 | Low |
| jimbaran group dinner | 10 to 100 (YoY up from zero) | Low |
| rumah makan di bali untuk rombongan | 10 to 100 | Medium |
| tempat makan rombongan di bali, tempat makan rombongan bus bali, makan malam rombongan jimbaran, paket makan rombongan bali, paket outing kantor bali, gathering kantor bali, tempat outing kantor bali, makan malam study tour bali, seafood jimbaran rombongan, paket seafood jimbaran rombongan, restoran jimbaran untuk rombongan, restoran halal jimbaran, restoran seafood halal bali, bali group dinner, bali tour group restaurant | no data (under 10) | none |
| Discover run on "restoran rombongan bali", "makan malam rombongan bali", "outing kantor bali" | 0 to 10 each, no related ideas | none |

Reading: group, agent and "outing kantor" terms have almost no Google search volume. The H4 hypothesis (title words bring `/events` impressions) is therefore **weak**; the title change is kept because it costs nothing. Real demand is the place and dinner terms ("seafood jimbaran") and partners reached by WhatsApp.

## 7. Open questions for the future

- Which AI assistants do our guests actually use? (GA4 `entry_source` for AI referrals; ask at the table.)
- Dola, Doubao, DeepSeek, Qwen: no first-party source on how they pick a restaurant was found. Re-check before spending effort.
- Does the rating (4.2) or the review volume (70) limit us more? (Norly: volume opens the door, rating ranks inside it.)
- Real group demand by origin city: needs Keyword Planner and the lead sheet "origin city" column.
