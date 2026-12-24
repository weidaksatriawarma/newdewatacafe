# Google Ads: setup, keywords, decisions, learning log

Account `512-138-3752`. State as of **2026-12-23**. Update this file whenever something changes in the account. Tracking setup: `ANALYTICS.md` §7.

## 1. Campaign

| Setting | Value |
|---|---|
| Name | `NDC \| Search \| Indonesia \| Rombongan` (**enabled 2026-12-24**) |
| Type, network | Search, Google Search only |
| Budget, bidding | Rp 100.000/day, Maximize clicks, max CPC Rp 6.000 |
| Locations | Indonesia, plus +20% bid on Banten, Jakarta, West Java, Central Java, Yogyakarta, East Java |
| Auto-tagging | On |
| Old Smart campaign `New Dewata Cafe` | Paused. Do not enable |
| Prepaid balance | Rp 3.153.153 after 11% VAT (top-up Rp 3.500.000) |

Why Java: owner data says the main market is domestic, especially from Java. Visitors from Java who are already in Bali are usually located in Bali, so they get no +20%.

## 2. Ad groups, keywords, ads

Final URLs match the ad message. Match types: `[exact]`, `"phrase"`.

**Seafood Jimbaran** → `/packages/`
`[jimbaran seafood]` `[seafood jimbaran bali]` `"seafood jimbaran"` `"restoran seafood jimbaran"` `"paket seafood jimbaran"` `"harga seafood jimbaran"` `"seafood kedonganan"` `"dinner jimbaran"` `"dinner di jimbaran"`* `"makan malam di jimbaran"` `"makan seafood di jimbaran"` `"makan di jimbaran"` `"tempat makan di jimbaran"` `"tempat makan jimbaran"` `"tempat makan seafood di bali"` `"restoran jimbaran"` `"restaurant jimbaran"` `"resto jimbaran"`* `"kuliner jimbaran"`*

**Rombongan dan Gathering** → `/group/`
`[tempat makan rombongan bali]` `"tempat makan rombongan di bali"` `"tempat makan rombongan jimbaran"` `"restoran untuk rombongan di bali"` `"restoran rombongan jimbaran"` `"makan malam rombongan bali"` `"paket makan rombongan bali"` `"tempat gathering di bali"` `"tempat gathering di jimbaran"` `"tempat gala dinner jimbaran"` `"restoran study tour bali"`

**Nama Restoran** → `/`
`[new dewata cafe]` `"new dewata cafe"` `"dewata cafe jimbaran"` `"dewata cafe kedonganan"`

\* added 2026-12-23.

**Campaign negative keywords (26):** `dijual franchise frozen gaji gratis grosir hotel kerja loker lowongan "pasar ikan" resep supplier villa` and, added 2026-12-23: `menega bendesa ganesha teba sundara kisik kampoeng "bebek bengil" "bawang merah" "lia cafe" kopi spa`

**Account assets (added 2026-12-23, under review):**
- Sitelinks: Paket & Harga, Menu Seafood, Makan Rombongan, Lokasi & Peta, Galeri Foto, Reservasi Meja
- Callouts: Menu Halal, Ada Musala, Tari Bali Tiap Hari, Buka 10.00 - 23.00, Tepi Pantai Kedonganan
- Location: **already on** (Business Profile `newdewatacafebali@gmail.com`, account level; corrected 2026-12-24)
- Not set up: images, call, message

## 3. Keyword research (Keyword Planner, Indonesia, Indonesian, read 2026-12-23)

Monthly searches and top-of-page bid range in IDR. Planner ranges are wide; real data will replace them.

| Keyword | Searches | Bid | Decision |
|---|---|---|---|
| seafood jimbaran | 1K–10K | 2.117–5.872 | Core |
| jimbaran bali seafood | 1K–10K | 1.899–5.447 | Covered |
| dinner jimbaran | 100–1K | 2.633–7.597 | Keep; upper bid is above our cap |
| tempat makan di jimbaran / makan di jimbaran | 100–1K | 1.585–6.205 | Keep |
| dinner di jimbaran | 100–1K | 2.121–5.037 | Added |
| resto jimbaran bali | 100–1K | 2.186–5.733 | Added as `"resto jimbaran"` |
| sunset dinner bali | 100–1K | 5.556–25.087 | Skip: too expensive |
| paket dinner bali, gala dinner bali | 10–100 | — | Too small to matter |
| menega (competitor) | 10K–100K | 3.879–10.750 | Negative: do not buy competitor names |
| cafe jimbaran bali | 1K–10K | 1.993–5.570 | Not added: mixed intent (coffee cafes) |

Group searches have very little volume. Expect groups to come from agents and referrals (`/mitra/`), not from this campaign.

## 4. Conversions

| Action | Role |
|---|---|
| `generate_lead` (GA4) | **Primary**: WhatsApp click or booking form |
| `DP masuk` (upload from clicks) | Secondary: paid deposits |
| `Contact Us`, `WhatsApp chat - website` | Secondary |

## 5. Decision rules (proposals; change them with data)

- **Offer first (Hormozi):** clear price, what is included, one action. Reply to chats within minutes; a slow reply wastes the click.
- **Own a niche (Thiel):** large groups with buses, especially from Java.
- **Delete before adding (Musk):** one campaign until it shows cost per deposit. No Performance Max or second language yet.
- **Protect capital (Buffett):** pause a keyword that spent Rp 150.000 with no `generate_lead`. Raise the budget only when cost per **deposit** is below the profit of one booking (owner must give the margin).

## 6. Weekly routine

1. Search terms report: add negatives, add good terms as keywords.
2. Fill `ads/weekly-log.csv` (totals only, **no guest names or phone numbers** in the repo).
3. Count leads by `Sumber:` in the lead sheet; upload paid deposits (`Goals > Conversions > Uploads`).
4. Change one thing, write it in the log with the reason, judge it the following week.

The lead sheet with guest names stays with the owner, outside this repository.

## 7. Change log

| Date | Change | Why |
|---|---|---|
| 2026-12-23 | Conversion roles set; `DP masuk` created | Avoid double counting; measure money |
| 2026-12-23 | `Nama Restoran` enabled; Java +20% | Brand searchers are close to booking; owner market data |
| 2026-12-23 | +3 keywords, +12 negatives, +11 assets | Planner volume; block competitor and non-dinner searches; larger ads |

## 8. Before launch: checked 2026-12-23

Hypothesis to test in week 1: with a faster `/group/`, more ad visitors stay long enough to open WhatsApp (compare `generate_lead` per click across pages).

- All sitelink URLs and ad landing pages return 200.
- Ad claims (800 guests, 20 buses, musala, halal, daily Balinese dance) match `reference/business-facts.md`.
- Mobile load of the main photo, one headless test run each (390 px, slowed CPU and network), not field data:

| Page | Before | After |
|---|---|---|
| `/` | 2,17 s | 1,70 s (no change made; run-to-run variation) |
| `/packages/` | 2,55 s | 2,57 s |
| `/group/` | 3,97 s | 1,28–1,66 s (video posters now load later) |

- Assets were "Under review". Ad review status could not be read (table did not load).

**Still open before enabling:** ads show Eligible; test one WhatsApp button on a real phone; check `generate_lead` in GA4 Realtime; name who answers chats; finish advertiser verification tasks in Admin; then enable only `NDC | Search | Indonesia | Rombongan`.

**PageSpeed Insights, mobile, 2026-12-23** (pagespeed.web.dev, lab data; no field data yet). Re-run after any change to these pages.

| Page | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| `/` | 100 | 1,7 s | 40 ms | 0 |
| `/packages/` | 99 | 1,7 s | 110 ms | 0,017 |
| `/group/` | 92 then **100** | 3,2 s then **1,7 s** | 120 then 30 ms | 0,005 then 0 |

The `/group/` fix: no fade-in on the title and top photo.

**Lead test 2026-12-24 (live site, no ad click):** one tap each on `/packages/`, `/group/` and `/` gave one `generate_lead` each plus the Ads conversion; GA4 Realtime showed 3. These 3 are **test data**: exclude them when counting real leads. Photos will be replaced later (owner).

## 9. Test length and lead tracking (decided 2026-12-24)

First evaluation on **day 14**, big decision on **day 30** (not day 7). Google: Smart Bidding "Learning" shows for up to 7 days (we start on Maximize clicks); judge over 2 weeks or 2 conversion cycles, whichever is longer ([answer 13020501](https://support.google.com/google-ads/answer/13020501)).

| When | Do | Allowed changes |
|---|---|---|
| Day 1–3 | Ads showing, spend normal, chats arriving | Only fix what is broken |
| Day 7 | Search terms report | Negative keywords only |
| Day 14 | First evaluation: keywords, pages, ads | Pause wasteful items, improve one thing |
| Day 30 | Cost per chat and per deposit | Continue, change, raise budget or stop |

At Rp 100.000/day: about Rp 1,4 juta by day 14, Rp 3 juta by day 30. Promo seen in the account: spend Rp 3 juta by 2027-02-21 to get Rp 3 juta credit (check terms in Billing). Stop early if search terms are clearly irrelevant, the WhatsApp button breaks, or nobody answers chats.

**Closing happens in WhatsApp**, so `generate_lead` alone is not enough. Whoever answers chats records at least **date, source (`Sumber:`), deposit**, plus `Kode iklan` and origin city when available. Upload paid deposits weekly. Files are outside the repo (`Downloads/dewatacafe-google-ads/`).

**Needed from the owner:** average profit per booking; target reply time (suggested: under 5 minutes in opening hours); who answers chats.

To run a review, ask: "review iklan minggu ini".

## 10. Launched 2026-12-24

Enabled at Weida's request: only `NDC | Search` (status Eligible, learning; 3 ads Eligible; assets Eligible). Smart campaign stays paused. Balance at launch Rp 3.153.153. Review dates: **day 7 = 2026-12-31** (negatives only), **day 14 = 2027-01-07**, **day 30 = 2027-01-23**. Week 1 falls in the year-end holiday, so do not treat it as a normal week.

Open at launch: phone test of a WhatsApp button and a named chat responder (not confirmed); Indonesia tax info (NIK) notice in Ads, for the owner; advertiser verification tasks; photos to be replaced later; ad strength "Average" (add a second ad per group). Only part of the keyword list was rechecked at launch: no disapprovals seen, 8 group keywords show "Low search volume".

**Tracking check 2026-12-24 (Goals > Summary):** all actions "Awaiting conversions" (no ad-click conversion yet). "Converted lead: Misconfigured" is expected because `DP masuk` is Secondary (0 primary). Not yet proven end to end: a conversion from a real ad click, and a `DP masuk` upload. Re-check on 2026-12-31.

**First day, read 2026-12-24 (partial, data lags):** Seafood ad 323 impressions, 15 clicks, avg CPC Rp 4.979, cost Rp 74.689, 0 conversions; Nama Restoran 2 and Rombongan 1 impression, 0 clicks. Location asset 327 impressions, 16 clicks. No group-ad change needed; second ad per group on 2026-12-31, Seafood Jimbaran first.

## 11. Budget recommendation (2026-12-24)

Keep **Rp 100.000/day for 30 days**; practical floor Rp 50.000/day (our judgement, no official minimum found). At about Rp 5.300 per click that is roughly 19 clicks a day (9 at Rp 50.000); monthly with 11% VAT about Rp 3,4 juta (1,7 juta). Google may spend up to 2x the daily budget in a day, at most 30,4x in a month. Raise by about 20% only after day 30 if ad cost per booking is below profit per booking (owner still has to give it).

## 12. Improvement list, in order (2026-12-24)

**A. Now (low effort, high impact):** reply to chats within 5 minutes; saved quick replies; end each reply with a question (date, time, guests); one follow-up the next day; record source and deposit; ask happy guests for a Google review (no reward).
**B. From 2026-12-31:** negative keywords from Search terms (obviously wrong searches can be blocked at once); a second ad per ad group, Seafood Jimbaran first, to reach "Good". Business Profile location is already linked.
**C. 2–6 weeks:** new photos and image assets; partnerships with Java tour agents and bus operators (`/mitra/`); a page for "gala dinner jimbaran"; upload deposits.
**D. Later, only if profitable:** more budget and Maximize conversions; Meta ads to WhatsApp; English campaign.

Do not change budget, bid, main keywords or landing pages in week 1. Quick-reply drafts were offered, not written yet.
