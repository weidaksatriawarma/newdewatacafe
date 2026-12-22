# ANALYTICS: tracking leads and traffic sources

Goal: know where visitors come from (Google, Maps, direct, social, **AI assistants such as ChatGPT, Gemini, Claude, Perplexity**) and which of them tap WhatsApp. Everything is WhatsApp, so a WhatsApp tap is the lead event.

Status 2026-12-05: **code done and tested locally. The Google accounts are not created yet** (GA4, GTM, Search Console need Weida's Google login and the real domain). Until `PUBLIC_GTM_ID` is set, the site loads no analytics at all.

## 1. What the code does

| Piece | File | Behaviour |
|---|---|---|
| GTM loader | `src/layouts/main.astro` | Loads GTM only if `PUBLIC_GTM_ID` is set. Consent Mode v2 defaults: analytics granted, ads denied; EEA, UK, Switzerland start denied. Loads nothing if the visitor switched statistics off on the privacy page. Legal basis: `PRIVACY_PDP.md`. |
| Event script | `src/scripts/track.ts` | Pushes events to `dataLayer`. Detects the entry source once per visit. |
| Booking form | `src/components/booking/BookingForm.tsx` | Sends `generate_lead` (type, guests, has_package only), then opens WhatsApp after 250 ms. |
| Privacy text | `src/data/i18n.ts` (`pv`) | States GA use and that no name, number or form text is sent. |

**Never sent:** name, phone, notes, message text, dates. Do not add them.

## 2. Event dictionary

Every event carries `page_slug`, `page_locale` and `entry_source`.

| Event | When | Extra parameters | GA4 key event? |
|---|---|---|---|
| `generate_lead` | Any tap on a WhatsApp link, or booking form submit | `method` = `whatsapp_chat`, `whatsapp_form` or `wechat_qr` (Chinese pages: tap on the WeChat button that opens the QR dialog; `cta` = `sticky-wechat`, `hero`, ...); `cta` = button location (`sticky-whatsapp`, `hero`, `group`, `booking-form`...); form only: `booking_type`, `guests`, `has_package` | **Yes (the only lead event, so no double counting)** |
| `call_click` | Tap on a `tel:` link | `cta` | Yes (secondary) |
| `directions_click` | Tap on Google Maps links | `cta` | No |
| `traffic_entry` | First page of a visit, or a new external source | `ai_assistant`, `referrer_host` | No |
| `video_play` | Play on a video facade | `video_title` | No |
| `language_switch` | Language menu | `to` | No |
| `email_click` | Tap on a `mailto:` link | `cta` | No |
| `gofood_click` | Tap on the GoFood link | `cta` | No |
| `social_click` | Instagram, YouTube, TikTok, Facebook, TripAdvisor | `network` | No |

`entry_source` values: `ai:chatgpt`, `ai:gemini`, `ai:claude`, `ai:perplexity`, `ai:copilot`..., `organic:google`, `maps`, `social:instagram`, `campaign:<utm_source>`, `referral:<host>`, `direct`.

Why a custom `entry_source` as well as GA's own channels: some assistants strip the referrer, and an internal page view has no referrer. ChatGPT usually adds `utm_source=chatgpt.com`, which is caught.

## 3. One-time setup (needs Weida's Google account)

1. **GA4:** create a property and a Web data stream for the real domain. Note the `G-XXXX` id. Data retention: 14 months.
2. **GTM:** create a Web container. Note `GTM-XXXXXXX`. Put it in `.env` (and in Cloudflare's variables) as `PUBLIC_GTM_ID`. Rebuild.
3. **GTM tags** (new workspace):
   - Tag *GA4 Configuration* (Google tag, id `G-XXXX`), trigger *All Pages*. Consent: analytics_storage required.
   - For each event in §2: a *GA4 Event* tag, trigger *Custom Event* with the same name. Send `method`, `cta`, `entry_source`, `ai_assistant`, `page_slug`, `page_locale`, `booking_type`, `guests`, `has_package`, `video_title`, `network`, `to` via Data Layer Variables. Enable `transport_type: beacon` on `generate_lead`.
   - Publish, then verify with GTM Preview and GA4 DebugView.
4. **GA4 custom dimensions** (Admin, Custom definitions, event scope): `cta`, `method`, `entry_source`, `ai_assistant`, `page_slug`, `booking_type`, `has_package`, `video_title`. Numeric metric: `guests`.
5. **Key events:** mark `generate_lead` and `call_click`.
6. **AI assistants channel:** Admin, Data display, Channel groups, copy the default, add a channel **AI assistants** above **Referral** and above **Organic Search**. Condition: Source matches regex (from Google's own help page):
   `^.*ai|.*\.openai.*|.*chatgpt.*|.*gemini.*|.*gpt.*|.*copilot.*|.*perplexity.*|.*claude.*|.*grok.*|.*deepseek.*$`
   Review the regex every quarter. Note that the leading `.*ai` is broad (it matches any source containing "ai"); check the Sources list after a month and tighten it if other sources fall in.
7. **Google Search Console:** add a *Domain* property (DNS TXT verification, so it needs the domain). Submit `https://<domain>/sitemap-index.xml`. Then link it to GA4 (Admin, Product links, Search Console) to see queries next to behaviour.
8. **Cross-domain / referral exclusions:** none needed. Add `wa.me` to *unwanted referrals* only if it ever shows as a source.
9. **Looker Studio** (optional, free): one page with sessions by channel, `generate_lead` by `cta`, `ai_assistant` split, top queries.

## 4. Reading it: what to look at weekly

- Acquisition, Traffic acquisition, secondary dimension `entry_source`: where visits come from, including AI.
- Events, `generate_lead` by `cta`: which buttons and pages produce taps.
- Same report by `page_slug`: which page brings leads (packages, group, romantic, events).
- Search Console: queries and pages by clicks and position; check the keyword table in `docs/seo-research/keywords-master.csv`.

## 5. The limit you must know: a tap is not a lead

GA sees a **tap on the WhatsApp button**, not a sent message or a booking. To close the loop:

1. Booking-form messages carry a ref code `NDC-YYMMDD-XXXX`. The owner or staff keeps a simple sheet: ref, date, did they book, spend. Compare weekly with `generate_lead` counts (`method=whatsapp_form`).
2. Quick-chat taps (`whatsapp_chat`) have no ref code. Staff can ask "Dari mana tahu kami?" (where did you hear about us) and note the answer. Optional: add a source line to the message later (ask Weida first, as it changes the message).
3. Track **closing rate** = bookings / taps per source. That is the number that decides where to spend effort.

**Verified 2026-12-08 on the live site:** a WhatsApp tap sends `generate_lead` (`method`, `cta`) to GA4 `G-CNZRKGPZYP` through GTM `GTM-K6QP8Z83`; `traffic_entry` and `page_view` also send. Tested with the Google Analytics requests blocked, so no test lead was recorded. **Set in GA4 2026-12-08:** account `418689169`, property `dewatacafe.com` (`567496509`): `generate_lead` marked as key event, event data retention changed from 2 to 14 months (user data already 14), Google signals already off. The other account `418611742` "New Dewata Cafe" holds only a property trashed on 5 December 2026 (permanent deletion 9 January 2027); do not use it.

## 6. Open items

- [ ] Create GA4, GTM, Search Console (needs Weida and the domain).
- [ ] Set `PUBLIC_GTM_ID` in `.env` and Cloudflare, rebuild, verify in Preview and DebugView.
- [x] No banner for statistics (decided 2026-12-08, `PRIVACY_PDP.md`). EEA, UK and Switzerland stay denied by default.
- [ ] Booking tracking sheet for the owner (ref code reconciliation).
- [ ] Consider a Cloudflare Web Analytics beacon as a cookieless second source (free, no GTM).

## 7. Paid ads: ready, switched off (added 2026-12-08)

Code: `src/lib/ads.ts` (IDs), `src/scripts/ads.ts` (tags), `src/components/site/ConsentBar.astro` (consent). With no ID set, no pixel code is shipped and no bar is shown.

**To switch on** (only when the owner starts paying for ads):

1. Create the pixel or conversion in the ad account and copy the ID.
2. Cloudflare > Workers > `newdewatacafe` > Settings > Build > Variables, add what you use:

| Variable | Where to find it | Example shape |
|---|---|---|
| `PUBLIC_META_PIXEL_ID` | Meta Events Manager > Data sources | 15 or 16 digits |
| `PUBLIC_TIKTOK_PIXEL_ID` | TikTok Ads Manager > Assets > Events | `C...` |
| `PUBLIC_GOOGLE_ADS_ID` | Google Ads > Goals > Conversions > tag setup | `AW-123456789` |
| `PUBLIC_GOOGLE_ADS_LEAD_LABEL` | same screen, the part after the `/` in `send_to` | letters and digits |

3. Rebuild (push or "Retry build").
4. Test with Meta Pixel Helper, TikTok Pixel Helper and Google Tag Assistant: press Allow, then tap WhatsApp.

**What is sent** (only after the visitor presses Allow):

| Site action | Meta | TikTok | Google Ads |
|---|---|---|---|
| Page view | `PageView` | page | tag config |
| WhatsApp button | `Contact` | `Contact` | lead conversion |
| Booking form sent to WhatsApp | `Lead` | `SubmitForm` | lead conversion |
| Call button | `Contact` | `Contact` | none |

Rules: no name, number, date or message text; no Meta advanced matching; do not also add the same pixels inside GTM (they would count twice). A tap is not a booking: set a low or no value until the lead sheet (§5) shows the real closing rate.

Tested 2026-12-08 with dummy IDs and external requests blocked: nothing loads before Allow or after Decline; after Allow the events above are queued. **Not yet tested against real ad accounts.** The TikTok loader follows TikTok's standard snippet; compare it with the snippet Events Manager gives when the account exists. Server-side Conversions API is not set up (it needs a server).

### Google Ads landing page (2026-12-22)

- Final URL: `https://dewatacafe.com/dinner-jimbaran/` (Indonesian), `https://dewatacafe.com/en/dinner-jimbaran/` (English).
- WhatsApp messages from it end with `(Kode: iklan-dinner)` or `(Code: ads-dinner)`. Count these chats and how many book: cost per booking = ad spend / bookings. This works without any cookie.
- The Ads conversion fires only for visitors who accept the consent bar, so Google Ads will report fewer leads than WhatsApp receives.

## 8. Link page for social bios (added 2026-12-08)

Page: `/links/` (Indonesian, also `/en/links/` and the other languages). Use **these tagged addresses**, so GA4 shows which account brings the WhatsApp taps:

| Where | Address to paste |
|---|---|
| Instagram bio | `https://dewatacafe.com/links/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| TikTok bio | `https://dewatacafe.com/links/?utm_source=tiktok&utm_medium=social&utm_campaign=bio` |
| Facebook page | `https://dewatacafe.com/links/?utm_source=facebook&utm_medium=social&utm_campaign=bio` |
| YouTube channel and video descriptions | `https://dewatacafe.com/links/?utm_source=youtube&utm_medium=social&utm_campaign=bio` |
| Printed card or table QR | `https://dewatacafe.com/links/?utm_source=qr&utm_medium=offline&utm_campaign=table` |

In reports: `generate_lead` by `cta` (`links-whatsapp`, `links-group`, `links-romantic`) and `entry_source` (`campaign:instagram`...). The Google Business Profile should keep the plain home page address, not this one.

### Deposit (offline) conversions, added 2026-12-23

- After Allow on an ad visit, `gclid` is kept 90 days in the browser (`ndc-gclid`) and written into the WhatsApp message as `Kode iklan: ...` (`src/scripts/ads.ts`). Declined or no answer: nothing is stored or added. Disclosed on the privacy page in all languages.
- Staff copy the code into the lead sheet. For each paid deposit, add a row to the upload file: `Google Click ID, Conversion Name, Conversion Time (yyyy-MM-dd HH:mm:ss, +0800), Conversion Value, IDR`. Upload weekly in Google Ads > Goals > Conversions > Uploads. Never put names or phone numbers in the file.
- Keep the deposit conversion action Secondary until there is enough data.

### Source line in every WhatsApp message, added 2026-12-23

`src/scripts/track.ts` appends `Sumber: ...` to every website WhatsApp link and to the booking form. `Iklan Google` / `Iklan <utm_source>` = paid; `Website (...)` = unpaid. It reads the visit's source (kept for the browser tab); with ad consent the stored click ID keeps it `Iklan Google` for 90 days and adds `Kode iklan`. Not covered: WeChat QR, phone calls, chats that do not start on the website. Declined visitors who come back later show as unpaid.
