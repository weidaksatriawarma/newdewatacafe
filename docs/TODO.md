# To-do: done, not done, next

Updated **2026-12-08**. One list. Update it at the end of every session.

`[x]` done · `[ ]` not done. **Who:** C = Claude (code), W = Weida, O = owner and staff.

## Where we are

| | |
|---|---|
| **Live now** (commit `29e7314`) | 5 languages (id, en, zh, ru, ko), indexing allowed, WhatsApp tap tracking working |
| **Ready on the computer, NOT live** | Everything in section 2 |
| **Biggest problems** | Not in Google yet · old site ranks first for the brand name · no website on the Google Maps profile · no record of which WhatsApp taps become bookings |

## Next steps, in this order

| # | Step | Who | Why here | Time | Done when |
|---|---|---|---|---|---|
| 1 | **Approve the privacy text, then deploy** | W, then C | Section 2 helps nobody until it is live | 15 min | `/fr/`, `/ja/`, `/hi/` open on dewatacafe.com |
| 2 | **Google Business Profile > Website = `https://dewatacafe.com`** | O | Cheapest step with a large effect on brand search and Maps | 5 min | The Maps listing shows a website button |
| 3 | **Google Search Console:** domain property, submit sitemap, request indexing of `/` and `/en/` | W + C (the DNS record needs W's yes) | Gets the site into Google and shows the search words | 30 min | `site:dewatacafe.com` shows pages (can take days) |
| 4 | **GA4:** `generate_lead` as key event, retention 14 months, Google signals off | W | Turns taps into a lead report | 10 min | Key event visible in reports |
| 5 | **Lead sheet:** date, ref code, source, people, booked yes/no, value | O (C can prepare it) | Without it nobody knows which effort makes money | 20 min, then daily | One week filled in |
| 6 | **Website link** on Instagram, TikTok, Facebook, YouTube | O | Free traffic and brand signal | 15 min | All four link to the site |
| 7 | **Reviews:** QR card on tables, specific replies to low-star reviews | O | Trust is the biggest sales risk | ongoing | New reviews every week |

## 1. Done and live
- [x] Website in Indonesian, English, Chinese, Russian and Korean; domain; indexing allowed
- [x] Booking form that writes the WhatsApp message
- [x] Google Tag Manager and GA4 `G-CNZRKGPZYP`; a WhatsApp tap sends `generate_lead` (verified on the live site 2026-12-08, without recording a test lead)
- [x] AI and search crawlers can open the site (21 identities tested, all 200; Cloudflare AI blocking off)

## 2. Done, waiting for deploy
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

## 3. Not done

**Needs a decision or information (W / O)**
- [ ] Update the Google rating on the site? Seen 2026-12-08: 4.2 from 70; the site says 4.1 from 68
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

## 4. Later: more visibility and leads

| # | Task | Who | Note |
|---|---|---|---|
| 8 | Right after deploy: check live pages, WhatsApp share previews, speed on a phone | C | Speed was not measured in this round |
| 9 | Bing Webmaster Tools; Cloudflare Crawler Hints (tells search engines about changes) | W + C | A Cloudflare setting, needs a yes |
| 10 | Group dinner planning sheet to send on WhatsApp | C writes, O approves | See `LEAD_PLAN.md` |
| 11 | Message past agents and group organisers; research 20 agencies in Java | O | Main market is groups |
| 12 | Three short videos a week | O | |
| 13 | Same name, address, phone and website on Grab, Traveloka, Expedia, Tripadvisor, Masaya Trip | O | |
| 14 | Improve titles and pages from Search Console search words | C | Needs 4 weeks of data or more |
| 15 | Monthly: ask ChatGPT, Gemini, Claude, Perplexity about a group seafood dinner in Jimbaran; note the answers | W | |
| 16 | Paid ads test | W / O | Only after the lead sheet shows closing rate and bill size |

## Weekly check (10 minutes)

| Date | WhatsApp taps | Bookings | Top source | Brand search position | Google reviews | Next action |
|---|---|---|---|---|---|---|
| 2026-12-08 | not read yet | not recorded | not read yet | not indexed | 4.2 from 70 | steps 1 to 3 |
