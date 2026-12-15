# To-do: done, not done, next

Updated **2026-12-08**. One list. Update it at the end of every session.

`[x]` done · `[ ]` not done. **Who:** C = Claude (code), W = Weida, O = owner and staff.

## Where we are

| | |
|---|---|
| **Live now** (deployed 2026-12-08) | 8 languages, `/links/` page, logo favicon, WhatsApp tap tracking, privacy controls, ads ready but off, Bing verified |
| **Ready on the computer, NOT live** | Nothing |
| **Biggest problems** | Waiting for Google and Bing to index · old site ranks first for the brand name · website link on the Maps profile not showing yet · no record of which WhatsApp taps become bookings |

## Next steps, by priority

**Done today (2026-12-08):** 8 languages · `/links/` page · logo favicon · Search Console · GA4 settings · Bing Webmaster Tools, IndexNow, Crawler Hints · phone speed check

| # | Priority | Step | Who | Done when |
|---|---|---|---|---|
| 1 | Now | Tagged links in Instagram, TikTok, Facebook, YouTube bios (`ANALYTICS.md` §8) | O | Bios open `/links/` |
| 2 | Now | Lead sheet: date, source, people, booked, value | C prepares, O fills daily | One week filled in |
| 3 | Now | Bing Places listing (`BING_AI_SEARCH.md`) | W says yes, O verifies | Listing live with website |
| 4 | This week | Review QR on tables; specific replies to low-star reviews | O | New reviews each week |
| 5 | This week | Message past agents, guides and group organisers with `/agent` or `/guide` (pages built 2026-12-16); decide commission and driver or guide perks | O | List made and contacted; terms decided |
| 6 | In 3 to 7 days | Check indexing in Search Console and Bing, Bing Site Scan, website button on Maps | W + C | Pages indexed, button visible |
| 7 | This week | Confirm guest photo permission, or C swaps the photos | O | Answer given |
| 8 | This week | Update the site rating to the current Google figure | W says yes, C | Site matches Google |
| 9 | 2 to 4 weeks | Group dinner planning sheet for WhatsApp | C writes, O approves | Staff can send it |
| 10 | 2 to 4 weeks | Three short videos a week | O | Posting regularly |
| 11 | 2 to 4 weeks | Tripadvisor claim; same contact details on Grab, Traveloka, Expedia; ask Bali listicle sites to include the cafe | O | Listings match and link to the site |
| 12 | 2 to 4 weeks | Ask the old developer to redirect `thenewdewatacafe.com` | O | Redirect or removal |
| 13 | Before 16 Jan 2027 | Lawyer check, legal business name, 72-hour request process | W + O | Privacy text final |
| 14 | After 4 weeks of data | Improve titles from search words; consider paid ads | C, O decides ads | Decision from numbers |

## 1. Done and live
- [x] Website in Indonesian, English, Chinese, Russian and Korean; domain; indexing allowed (French, Japanese and Hindi added 2026-12-08, see section 2)
- [x] Booking form that writes the WhatsApp message
- [x] Google Tag Manager and GA4 `G-CNZRKGPZYP`; a WhatsApp tap sends `generate_lead` (verified on the live site 2026-12-08, without recording a test lead)
- [x] AI and search crawlers can open the site (21 identities tested, all 200; Cloudflare AI blocking off)

## 2. Done 2026-12-08
- [x] French, Japanese, Hindi pages (8 languages, 122 pages), with French and Japanese share images
- [x] Keyword research for French, Japanese, Hindi and the India market
- [x] Share images for Chinese, Russian, Korean; language suggestion bar
- [x] Cream background on the 10 package photos; newer photos in the Packages and Menu slideshows
- [x] Layout fixes (Russian group cards, Korean date, long Japanese and Hindi text)
- [x] Brand name data for Google (`WebSite` and logo), area served, updated `llms.txt`
- [x] Privacy: law research (UU PDP, PP 33/2026), new text, statistics off-switch
- [x] Meta Pixel, TikTok Pixel, Google Ads conversion: prepared, off until IDs are set
- [x] Docs: `BRAND_SEARCH.md`, `LEAD_PLAN.md`, `PRIVACY_PDP.md`, `ANALYTICS.md`
- [x] Checks 2026-12-08: typecheck, lint, build; 120 pages at 375 and 1280 px
- [x] Search Console: sitemap resubmitted (status Success), indexing requested for `/` and `/en/`. Property is in the Google account used in the Brave profile "Hosting 2 Main"
- [~] Google Business Profile website: applied by the owner side, not showing yet (Google review)
- [x] GA4 (property `dewatacafe.com`, 567496509): `generate_lead` is a key event; event and user data kept 14 months; Google signals off (2026-12-08)
- [ ] Optional: state "14 months" on the privacy page (needs approval, then deploy)

- [x] `/links/` page in 8 languages, footer link, tagged bio addresses (`ANALYTICS.md` §8), live
- [x] Logo favicon set, live
- [x] Bing Webmaster Tools: verified, sitemap, indexing request, Site Scan; IndexNow; Cloudflare Crawler Hints on (`BING_AI_SEARCH.md`)
- [x] Phone speed check: 99 / 93 / 100 / 100

## 3. Not done

**Needs a decision or information (W / O)**
- [x] Google rating on the site updated to 4.2 from 70 (snapshot 2026-12-08), approved by Weida 2026-12-16; refresh again before any ad push
- [ ] Delivery areas: which exactly? ("Area served" is almost all Bali, mainly Jimbaran; delivery still says "selected zones")
- [ ] Photo consent: some hero photos show recognisable guests; confirm permission, or C swaps them
- [ ] Business legal name (PT, CV or person) for the privacy page
- [ ] Lawyer check of privacy text and consent before **16 January 2027**
- [ ] Staff process to answer data requests within 72 hours
- [ ] Direct "write a review" link for the QR page
- [ ] TripAdvisor: find and claim the listing
- [ ] Old site: ask the previous developer to redirect or remove `thenewdewatacafe.com`
- [ ] New food and venue photos
- [ ] Native proofreading: Chinese, Russian, Korean, French, Japanese, Hindi

**Only when ads start (W / O)**
- [ ] Ad accounts, pixel and conversion IDs, budget (`ANALYTICS.md` §7)
- [ ] C: test the pixels against the real accounts

**Known limits**
- Hindi script has no measured search volume; Indian visitors search in English
- Guests from mainland China may not be able to open WhatsApp
- The Rp 450.000 set photo has slightly rough edges after the background change
- Older red-cloth photos are still in the Gallery
- Analytics counts a WhatsApp tap, not a sent message or a booking

## 4. Also later
- Microsoft Clarity (declined for now; needs consent if added)
- Monthly: ask ChatGPT, Gemini, Claude and Perplexity about a group seafood dinner in Jimbaran and note the answers

## 2026-12-16: next improvements, ranked (low effort to high impact, then high effort)

Items already in `PRIORITIES.md`, `LEAD_PLAN.md` or `BACKLOG.md` are only referenced. New items are marked NEW.

| # | Step | Who | Effort | Status / note |
|---|---|---|---|---|
| 1 | NEW Send the owner the partner-terms questions on WhatsApp: commission (yes or no, %), free meal for driver and guide, group minimum, pre-booking limit and days ahead, who answers and in how many hours, PDF rate sheet, approve the 3 promise lines on `/agent` and `/guide` | W sends, O answers | S | Draft written in the chat 2026-12-16. Then C fills `src/data/partner.ts` |
| 2 | NEW Owner decides the online DP details: methods (QRIS, bank transfer), account name, who sends the details, how fast, DP for all bookings or only groups and high season. No account numbers on the site | O | S | Pages say "paid online, details on WhatsApp" |
| 3 | NEW Show the online DP line also on `/group`, `/packages` FAQ and `/reserve`, and in `facilities.ts` (these still say "50% when you book"; changing the English string needs the 6 locale files) | C | S | After step 2 |
| 4 | NEW Look at `/agent` and `/guide` at 375 px and 1280 px, then commit | C | S | Built and checked by build only |
| 5 | Message past agents, guides and organisers with `/agent` or `/guide` (TODO row 5) | O | S | After step 1 |
| 6 | Lead sheet filled daily, with a "source" column that includes agent and guide name | O | S | `LEAD_PLAN.md` |
| 7 | Reply to low-star reviews, review QR on tables, fix the recurring complaints before more traffic | O | S | `PRIORITIES.md` 7c |
| 8 | NEW Refresh the Google rating on the site (now 4.2 from 70, snapshot 2026-12-08) before any ad push and when the number moves | C | S | `src/data/site.ts` |
| 9 | NEW Re-run Google Keyword Planner for: tempat makan rombongan bali, rumah makan rombongan bali, paket outing kantor bali, gathering kantor bali, study tour bali makan malam. Today only Autocomplete was checked, no volumes | W (browser session) | S | Rows in `seo-research/keywords-master.csv` |
| 10 | Group dinner planning sheet and one-page proposal PDF for the coordinator's boss | C writes, O approves | M | `LEAD_PLAN.md`, `PRIORITIES.md` 19 |
| 11 | WhatsApp Business: labels (agent, guide, group, individual), quick replies, away message, reply-time promise | O | S | |
| 12 | 3 short videos a week, each ending with one WhatsApp action | O | M | |
| 13 | Bing Places, TripAdvisor claim, website link on Google Business Profile | O | S | |
| 14 | NEW Printable one-page "scan to book" for agents and guides (QR to `/agent` and `/guide` with a tag), handed out or sent as an image | C | S | Fits `IMPROVEMENT_MENU` A21 |
| 15 | Agent network outreach: 20 agents in Java and Bali, one personal message a day for 100 days | O | L | `LEAD_PLAN.md` |
| 16 | NEW Per-origin pages for Java coordinators ("makan malam rombongan di Bali dari Surabaya, Jakarta, Bandung, Semarang, Jogja"): rundown, transport tip, same group form. Autocomplete shows they search "rumah makan untuk rombongan bus di [city]" at home. Test one page first | C | M | Idea, no volume data yet. Needs the Keyword Planner check (step 9) |
| 17 | Paid test to Java (Meta or Google) to `/group`, after the lead sheet shows close rate and average bill | O decides | M | Pixels ready, IDs missing |
| 18 | Dashboard per source: leads, closings, value, margin. Double the source that proves itself, not five at once | C | M | `BACKLOG.md` E |
| 19 | Event pages with real cases (study tour, office gathering) once photos and permission exist | C | L | |
| 21 | NEW Chrome extension: tab creation was refused on 2026-12-16 ("restricted in standalone sidebar mode"). Open Claude in Chrome in a normal window, then run Keyword Planner (group, outing, agent terms), Trends, Search Console, Maps ratings, AI check; record in `EVALUATION_LOG.md` §6 | W | S | Blocks the volume data |
| 22 | NEW Find where ChatGPT's 2.3 rating for New Dewata Cafe comes from (Google shows 4.2 from 73): check Apple Maps, Foursquare, Traveloka, Tripadvisor, duplicate listings; claim and correct | W, O | S | `EVALUATION_LOG.md` §6.1 |
| 23 | NEW Review volume: competitors have 2,000 to 4,000 Google reviews, we have 73. Review QR on tables, WhatsApp ask after the meal, reply to every review | O | M, ongoing | Biggest gap for Gemini and Perplexity |
| 24 | NEW Get into the pages AI reads: nibble.id and other Jimbaran listicles, Tripadvisor claim, Traveloka listing correct | O | M | Perplexity sources, §6.1 |
| 25 | NEW Add a footer link to `/facts` (needs a label in all 8 languages) and a Google Business Profile link to it; add `sameAs` for Tripadvisor when claimed | C | S | `/facts` is linked only from group, agent, guide and llms.txt now |
| 26 | NEW Re-run the four AI tests (§6.1) and Keyword Planner monthly; test Copilot, Claude, Grok, Meta AI when Weida logs in | C+W | S | |
| 20 | NEW AI recommendation work: one set of facts everywhere (decide 10:00 or 11:00), complete Google Business Profile with price level, Facebook and Instagram, Bing Places, Apple Business Connect, TripAdvisor, review volume, web mentions, monthly 10-question AI check | O, C, W | S to M | Full list and evidence: `GEO_AI_RECOMMENDATION.md` §4 |

**Competitor notes (Jimbaran, read 2026-12-16):** Bawang Merah, Jaansan and Cuca publish capacity, parking, minimum group, deposit and notice days; a booking site publishes per-person price ladders with a 50% DP example; Nusantara (Nuanu) publishes a 10% agent commission and a free driver and guide meal. We publish none of the commission terms until the owner decides (step 1).

## 2026-12-16: AI recommendation work, done and not done

**Done (in the code, build passes, 162 pages; commit and deploy follow in the same session)**
- [x] `/facts` fact sheet (ID, EN; headings English elsewhere), linked from the footer in all 8 languages, `/group`, `/agent`, `/guide`, `llms.txt`
- [x] `/plan`: sunset time by month (calculated, WITA), travel time from the airport, Kuta, Seminyak, Nusa Dua, Ubud, Gilimanuk (Google Maps, 2026-12-16), group evening plan, price per person, FAQ with schema
- [x] `/surabaya`: first per-origin-city page (test); `/agent` and `/guide` rewritten; online DP wording on those pages
- [x] `ReserveAction` in the Restaurant schema; robots names Meta-WebIndexer, Applebot, bingbot; rating 4.2 from 73
- [x] 375 px check of `/plan`, `/facts`, `/guide`, `/surabaya` (iframe test); one overflow fixed on `/guide`
- [x] AI tests: ChatGPT x2, Gemini, Perplexity, Meta AI; Keyword Planner volumes (`EVALUATION_LOG.md` §6)

**Not done, and why**
- [ ] Partner terms on `/agent` and `/guide` (commission, free meal, minimum group): **owner decision, Weida asks the owner on WhatsApp** (draft in the chat 2026-12-16; row 1 above)
- [ ] Online DP wording on `/group`, `/packages`, `/reserve`, `facilities.ts`: needs the English string and 6 locale files changed together
- [x] Deployed 2026-12-16 (commit `314293c`, all new pages return 200 on dewatacafe.com); `node scripts/indexnow.mjs` run: 160 URLs sent, HTTP 200
- [ ] Ask Google to index `/facts`, `/plan`, `/surabaya`, `/agent`, `/guide`: Search Console URL inspection, "Request indexing" for each. **Blocked:** the `dewatacafe.com` property is not in the Google account active in Brave "Main" (that account lists agungweida.com and others). Weida opens the account that owns it (Brave profile "Hosting 2 Main"), or tells Claude when that profile is connected. Bing: IndexNow already sent; manual URL submission in Bing Webmaster Tools is optional
- [x] Grok tested 2026-12-16: we are not named (see `EVALUATION_LOG.md` §6.1)
- [ ] Tests not run: Copilot (no consumer chat found), Claude (site blocked in the extension), DeepSeek, Qwen, Doubao, Dola
- [ ] Google Trends and Search Console queries not read
- [x] `/plan`, `/surabaya`, `/agent`, `/guide`, `/facts` translated into zh, ru, ko, fr, ja, hi (2026-12-16, `src/data/b2b/`); keywords from `keywords-master.csv` and a new Autocomplete check per language
- [ ] Native proofreading of those six languages (new pages included); Keyword Planner volume bands for fr, ja, hi and for the sunset and airport phrases (Autocomplete shows demand exists but gives no volume)
- [ ] More origin-city pages (Jakarta, Bandung, Semarang, Jogja): only after `/surabaya` shows impressions or WhatsApp taps
- [ ] `sameAs` TripAdvisor: after the listing is claimed (`site.social.tripadvisor`)
- [ ] Owner tasks: more Google reviews, complete Google Business Profile, 10:00 vs 11:00 hours, find the 2.3 rating source, TripAdvisor, Bing Places, Apple Business Connect, listicle mentions, fix the recurring complaints

## Weekly check (10 minutes)

| Date | WhatsApp taps | Bookings | Top source | Brand search position | Google reviews | Next action |
|---|---|---|---|---|---|---|
| 2026-12-08 | not read yet | not recorded | not read yet | not indexed | 4.2 from 70 | bios, lead sheet, Bing Places |
