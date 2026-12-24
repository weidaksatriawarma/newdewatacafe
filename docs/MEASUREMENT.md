# Measurement: organic and paid traffic, one place to evaluate

Started 2026-12-24. Read this before judging SEO or ads. Never overwrite a number: add a dated row. No guest names or phone numbers in this repo.

## 1. The funnel and where each step is read

| Step | Organic | Paid (Google Ads) |
|---|---|---|
| Search demand (keyword research) | `seo-research/`, `SEO_KEYWORDS.md`, `SEO_RESEARCH.md` | `GOOGLE_ADS.md` §3 |
| Seen | GA4 > Search Console > Queries (impressions, position) | Ads > Keywords, Search terms (impressions) |
| Visit | GA4 > Traffic acquisition (Organic Search, Social, AI Assistant, Direct) | Ads (clicks, cost) and GA4 (Paid Search) |
| WhatsApp tap | GA4 key event `generate_lead` | Ads conversion `generate_lead`, Primary |
| Chat received | Lead sheet, `Sumber: Website (...)` | Lead sheet, `Sumber: Iklan Google` |
| Deposit | Lead sheet | Lead sheet, then upload `DP masuk` |

The last two rows are the only ones that show money. They depend on a person filling the lead sheet.

## 2. Numbers to compare each review

Visits, WhatsApp taps, taps per visit, chats, deposits, deposit value; for ads also cost, cost per chat, cost per deposit. Decision rules: `GOOGLE_ADS.md` §5 and §9. Weekly totals: `ads/weekly-log.csv`.

## 3. Baseline before ads (read 2026-12-24, period 2026-11-26 to 2026-12-23)

**GA4 traffic acquisition**

| Channel | Sessions | Key events |
|---|---|---|
| Direct | 177 | 8 |
| Organic Social | 20 | 3 |
| Organic Search | 16 | 2 |
| AI Assistant | 8 | 2 |
| Unassigned | 1 | 3 |
| Total | 222 | 18 |

Caution: includes our own tests and team visits (probably much of Direct and Unassigned). Do not treat the 18 as real leads.

**Google organic (Search Console data in GA4):** 5 clicks, 678 impressions, CTR 0,74%, average position 14,4, 126 queries.

| Query | Impressions | Clicks | Position |
|---|---|---|---|
| new dewata cafe | 110 | 2 | 2,6 |
| gala dinner jimbaran | 68 | 1 | 7,2 |
| dewata cafe jimbaran | 15 | 1 | 2,6 |

Leads (hypotheses, not yet tested): the brand name is not first in Google, so check the Business Profile; "gala dinner jimbaran" is the first non-brand query worth improving a page for.

## 4. Known gaps (2026-12-24)

| Gap | Effect | Fix | Who |
|---|---|---|---|
| ~~No GA4 custom dimensions~~ Done 2026-12-24: `cta`, `method`, `entry_source`, `ai_assistant`, `page_slug`, `booking_type`, `has_package`, `video_title`, metric `guests` (the GTM event tag sends all of them) | Breakdown works for data **from 2026-12-24 on**, usually after a day or two | Check in a report on 2026-12-31 | Claude on request |
| Visitors who refuse cookies are only partly measured | GA4 and Ads show fewer than WhatsApp receives | Count chats in the lead sheet | Whoever answers chats |
| Lead sheet not started | No cost per deposit | Start it now | Owner |
| Our test visits are in GA4 | Inflated baseline | Note test dates; consider an internal traffic filter | Weida |
| No real ad conversion and no `DP masuk` upload yet | Path not proven end to end | Check 2026-12-31 | Claude on request |
| Profit per booking unknown | Cannot say whether ads pay | Ask the owner | Owner |

## 5. Review rhythm

Weekly: search terms, organic queries, `weekly-log.csv`. Day 14 (2027-01-07) and day 30 (2027-01-23) for ads. Monthly: add a row to §3 style tables and to `EVALUATION_LOG.md`. Ask: "review iklan minggu ini".

## 6. Telling paid from organic

| Where | Paid | Organic |
|---|---|---|
| WhatsApp message | `Sumber: Iklan Google` | `Sumber: Website (pencarian google)`; other sources named the same way |
| GA4 > Generate leads > Traffic acquisition, Key events = `generate_lead` | row Paid Search | row Organic Search |
| Google Ads > Campaigns, column Conversions | ad clicks only | never counted |

GA4 reports lag 24–48 hours. On 2026-12-24 there was no Paid Search row yet: check on 2026-12-26; if Ads shows clicks and GA4 still has no Paid Search, investigate. Guests can delete the `Sumber:` line before sending.
