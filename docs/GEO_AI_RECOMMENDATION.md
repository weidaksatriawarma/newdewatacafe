# GEO_AI_RECOMMENDATION: how AI assistants pick a restaurant, and what we do about it

Written 2026-12-16 from public studies (links below). **Nobody can guarantee place number one in every AI answer.** Answers change by question, location, language and day. The goal is to be in the answer more often, named earlier, with correct facts. Older notes: `GEO_OFFSITE.md` (off-site audit), `BING_AI_SEARCH.md` (Bing setup), `SEO_STATUS.md`. Language gaps: `I18N_COVERAGE.md`.

## 1. What the evidence says

**Two doors** (Norly study, 4,776 venues in Canggu and Ubud, 4 AI assistants, 2,208 answers; association, not proof):
- **Door 1, getting into the answer:** own website (1.9x odds), review volume (1.6x per step), price level filled in (1.5x), mentions across the web (1.4x per step). **Star rating did nothing at this door.**
- **Door 2, being named first:** rating (1.17x per step), review volume (1.3x), website (1.33x). Recent reviews probably help (1.4x, just missed significance).
- 85.6% of venues were never named. The venue's own website was the single most cited source. TripAdvisor was third.
- AI rarely invents venues (0.08%) but recommended **closed** venues 93 times, because old reviews and listicles stay online. Keep our facts current everywhere.

**Where the answers come from** (Yext 2025/2026, Local Falcon 2026, SOCi):
- Brand website: 21 to 40+% of citations for factual questions. Google Maps/Business Profile: 30 to 48% (Gemini uses the profile but does not cite it).
- For food and drink, ChatGPT took ~63% of citations from directories (Google listings, TripAdvisor), Claude ~24% from reviews and social, Gemini under 3% from reviews. Perplexity favours industry directories (TripAdvisor).
- Restaurants with a claimed Google profile were visible more often (26% vs 18%). A Facebook or Instagram page lifted visibility more than a plain website. No website: 16.7%.
- Recommended businesses average 4.3 to 4.4 stars on Perplexity and ChatGPT (Google average 4.2). Schema markup alone showed no clear link in two studies.
- Reddit was only ~2% of citations once location and intent were applied.

## 2. Per assistant (what is documented, checked Nov/Dec 2026)

| Assistant | Where it reads | What we do |
|---|---|---|
| **ChatGPT** | Unnamed search partners (Microsoft linked), reported Bing, Yelp licensing, own crawler `OAI-SearchBot` (documented). Heavy on directories for "best" questions | Allow `OAI-SearchBot` (done). Bing Places, TripAdvisor, Google listing, IndexNow (done) |
| **Gemini, AI Overviews, AI Mode** | Google Search index + Google Maps/Business Profile (documented). A page only needs to be indexed and snippet-eligible | Google Business Profile is the main lever. Search Console (done). Do not block `Google-Extended` (it also governs Gemini grounding) |
| **Copilot** | Bing (documented) | Bing Webmaster Tools, IndexNow (done), Bing Places (open) |
| **Perplexity** | Own index, `PerplexityBot` (documented); `Perplexity-User` ignores robots.txt | Allowed (done). TripAdvisor and industry directories |
| **Meta AI** | Own `Meta-WebIndexer` (documented); Google and Bing results reported (2024) | Do not block `Meta-WebIndexer`. Facebook and Instagram pages complete and consistent |
| **Claude** | Search tool, Brave reported; `Claude-SearchBot` (documented) | Allowed (done). Reviews and social |
| **Grok** | Web search + X posts; index and crawler not documented | Keep an active, correct X or social presence. Unverified |
| **DeepSeek** | Own search index (reported, Oct 2026); no crawler documented | Nothing specific. Strong Google/Bing presence is the best proxy. Unverified |
| **Qwen / Quark** (Alibaba) | Not disclosed | Same. Unverified |
| **Doubao** (ByteDance) | Own index, `Bytespider` (reported); consumer app index not confirmed | Mostly Chinese-language users; our zh pages and the WeChat QR are the fit. Unverified |
| **Dola** | **Not verified.** No first-party documentation found in this research | Do not claim anything until checked |
| **Siri / Apple Maps** | Applebot, Apple Business Connect | Apple Business Connect listing (open) |

## 3. What is done on the site (do not redo)

`robots.txt` allows the AI crawlers we know; `llms.txt` with confirmed facts; answer-first fact blocks (Group, Romantic, Events), FAQ pages with `FAQPage` JSON-LD; `Restaurant`, `Menu`, `Offer`, `BreadcrumbList`, `WebSite` data; real prices as text in Rupiah; 8 languages with `hreflang`; per-page titles from keyword research; fast pages; IndexNow and Bing verified; `/agent` and `/guide` pages (2026-12-16) with confirmed facts and FAQ.

## 3b. Done 2026-12-16 for AI (second step)

- `/facts` fact sheet page (ID, EN; other languages show English headings, facts from the translated data): capacity, parking, halal, prayer room, hours, down payment, WhatsApp, price range, rating with date, **last checked date**. Modelled on what competitors publish and what ChatGPT cited ("informasi resmi").
- `Restaurant` JSON-LD gets a `ReserveAction` pointing to WhatsApp; `llms.txt` lists the fact sheet and the last checked date; `robots.txt` names `Meta-WebIndexer`, `Applebot` and `bingbot` as allowed; `/facts` linked from `/group`, `/agent`, `/guide`.
- Site rating set to Google's current 4.2 from 73 (read on Maps 2026-12-16).
- First AI test baseline: `EVALUATION_LOG.md` §6.1.

## 4. Action list, low effort to high impact

| # | Action | Why (evidence) | Who | Effort |
|---|---|---|---|---|
| 0 | **Find the source of the 2.3 rating** that ChatGPT showed for us (Google shows 4.2). Likely another map or directory provider (Apple Maps, Foursquare, a duplicate listing, Traveloka): search the name there, claim and correct it | Wrong rating hurts door 2 on ChatGPT | O/W | S |
| 1 | **One set of facts everywhere.** Decide 10:00 or 11:00 opening hours (open since 2026-12-05) and fix Instagram, Facebook, Traveloka, Maps; remove the old 2013 phone number on VyMaps; Facebook location Kedonganan, not Denpasar | AI cross-checks and quotes stale data; wrong facts = fewer mentions | O | S |
| 2 | **Complete the Google Business Profile**: website link with UTM, **price level filled**, primary category, services, WhatsApp, 10+ real photos, description with real keywords, weekly posts, Q&A with real answers | Largest source for Gemini and AI Overviews; price level raises odds 1.5x | O | S |
| 3 | **Facebook and Instagram pages complete**, same name/address/hours, link to `dewatacafe.com`, post often | Social pages lifted AI visibility more than a plain site; Meta AI and Grok read them | O | S |
| 4 | **Bing Places + Apple Business Connect** | Copilot, ChatGPT (Bing route), Siri | O | S |
| 5 | **Claim TripAdvisor** with the same details; ask happy guests to review there | TripAdvisor is the 3rd most cited source in Bali; Perplexity and ChatGPT rely on it | O | S |
| 6 | **Review volume and freshness**: QR on tables, ask on WhatsApp after the meal, reply to every review specifically (no rewards for reviews). 70 reviews is the weak point | Volume opens door 1; rating (4.2 now) ranks at door 2; fresh reviews likely help | O | M, ongoing |
| 7 | **Fix the recurring complaints** (water, toilets, kitchen, driver-steered guests) before pushing more traffic | Rating ranks us at door 2; low-star text is also read by AI | O | S |
| 8 | **Mentions on the web**: Bali "best Jimbaran seafood" lists (baliholidaysecrets, finnsbeachclub, nibble.id), tour blogs, agent sites linking `/agent`, YouTube and TikTok descriptions with the canonical facts | "Mentions across the web" 1.4x per step; listicles are retrieved | O/C | M |
| 9 | **More first-party answer pages** in the words guests ask: sunset time by month, how to get here, price per person, group dinner rundown (planned in `WHAT_IS_DONE.md` TODO 1 to 3) | Our own site is the top cited source for factual questions | C | M |
| 10 | **Measure monthly**: ask ChatGPT, Gemini, Perplexity, Copilot, Claude, Grok the same 10 questions (ID and EN), log who is named and which sources are cited; Bing "AI Performance"; GA4 `entry_source` from AI referrals | Without a baseline we cannot tell what works | C+W | S |
| 11 | **Agent and guide network** (`/agent`, `/guide`, outreach) | Agents and guides are reached by WhatsApp, not by search; also creates third-party mentions | O | L |

## 5. Rules

- No fake reviews, paid reviews, review rewards, invented awards or "best" claims in our own voice (`CLAUDE.md` rules 2 and 10).
- No hidden text or prompts aimed at AI, no cloaking. Facts only, same as on the page.
- Re-check every claim about a specific assistant before using it: this field changes monthly. Mark anything unverified as such.

## Sources (read 2026-12-16)

- Norly, "At least 85% of restaurants are invisible to AI" (Canggu and Ubud): https://norly.co/blog/invisible-to-ai-study
- Local Falcon, Restaurant AI Visibility Index: https://www.localfalcon.com/research/the-restaurant-ai-visibility-index-how-restaurants-appear-in-ai-search
- Yext, AI citations and "Does every AI read you the same": https://www.yext.com/research/articles/ai-citations-user-locations-query-context/ and https://www.yext.com/research/explainers/does-every-ai-read-you-the-same/
- SOCi, factors driving AI visibility: https://golocal.soci.ai/rs/355-TUF-572/images/The-Factors-Driving-AI-Invisibility_v2.pdf
- Which index each AI uses: https://www.pagetraffic.com/blog/what-search-engine-does-each-ai-use/ , https://rankry.ai/blog/which-search-index-each-ai-engine-uses/ , https://usenordo.com/guides/how-ai-assistants-find-businesses
- OpenAI crawlers: https://developers.openai.com/api/docs/bots ; Perplexity crawlers: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
