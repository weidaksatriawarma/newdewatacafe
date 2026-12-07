# To-do: done, not done, next

Updated **2026-12-08**. One list. Update it at the end of every session.

`[x]` done · `[ ]` not done. **Who:** C = Claude (code), W = Weida, O = owner and staff.

## Where we are

| | |
|---|---|
| **Live now** (commit `6c19f8a`, deployed 2026-12-08) | 8 languages, indexing allowed, WhatsApp tap tracking, privacy controls, ads ready but off |
| **Ready on the computer, NOT live** | The `/links/` page for social bios |
| **Biggest problems** | Waiting for Google to index · old site ranks first for the brand name · website link on the Maps profile not showing yet · no record of which WhatsApp taps become bookings |

## Next steps, by priority

**Done today (2026-12-08):** deploy of 8 languages · Search Console sitemap and indexing request · GA4 key event, 14-month retention, signals off

| # | Priority | Step | Who | Done when |
|---|---|---|---|---|
| 1 | Now | Deploy the `/links/` page | W says yes, C | Page opens on dewatacafe.com |
| 2 | Now | Tagged links in Instagram, TikTok, Facebook, YouTube bios (`ANALYTICS.md` §8) | O | Bios open `/links/` |
| 3 | Now | Lead sheet: date, source, people, booked, value | C prepares, O fills daily | One week filled in |
| 4 | This week | Review QR on tables; specific replies to low-star reviews | O | New reviews each week |
| 5 | This week | Message past agents, guides and group organisers | O | List made and contacted |
| 6 | In 3 to 7 days | Check indexing in Search Console and the website button on Maps | W + C | Pages indexed, button visible |
| 7 | This week | Confirm guest photo permission, or C swaps the photos | O | Answer given |
| 8 | This week | Update the site rating to the current Google figure | W says yes, C | Site matches Google |
| 9 | 2 to 4 weeks | Group dinner planning sheet for WhatsApp | C writes, O approves | Staff can send it |
| 10 | 2 to 4 weeks | Three short videos a week | O | Posting regularly |
| 11 | 2 to 4 weeks | Same contact details on Grab, Traveloka, Expedia, Tripadvisor | O | Listings match |
| 12 | 2 to 4 weeks | Ask the old developer to redirect `thenewdewatacafe.com` | O | Redirect or removal |
| 13 | 2 to 4 weeks | Bing Webmaster Tools; speed check on a phone | W + C | Done and recorded |
| 14 | Before 16 Jan 2027 | Lawyer check, legal business name, 72-hour request process | W + O | Privacy text final |
| 15 | After 4 weeks of data | Improve titles from search words; consider paid ads | C, O decides ads | Decision from numbers |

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

**Built, not live yet**
- [x] `/links/` page in 8 languages, footer link, tagged bio addresses (`ANALYTICS.md` §8)
- [ ] Deploy it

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

## 4. Also later
- Cloudflare Crawler Hints (needs Weida's yes)
- Monthly: ask ChatGPT, Gemini, Claude and Perplexity about a group seafood dinner in Jimbaran and note the answers

## Weekly check (10 minutes)

| Date | WhatsApp taps | Bookings | Top source | Brand search position | Google reviews | Next action |
|---|---|---|---|---|---|---|
| 2026-12-08 | not read yet | not recorded | not read yet | not indexed | 4.2 from 70 | deploy `/links/`, bios, lead sheet |
