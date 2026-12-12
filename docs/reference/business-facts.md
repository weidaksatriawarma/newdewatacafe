# Reference: Business Facts

> Source of truth for NAP, Google Maps data and Google attributes. Snapshot date 2026-12-05. Re-verify before launch. Moved from PRD v0.1 (§1, §17, §18).

## 0. Canonical contact block (use exactly this on the website)

Confirmed by Weida on 2026-12-05 from the Google Maps listing: use this WhatsApp number and address on the website.

| Item | Value |
|---|---|
| **Name** | New Dewata Cafe (brand form "The New Dewata Cafe"; pick one and keep it) |
| **Address (single line)** | Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361 |
| **Address (structured, for schema)** | streetAddress: Jl. Pantai Kedonganan No.1100 · addressLocality: Kedonganan (Kec. Kuta) · addressRegion: Bali (Kabupaten Badung) · postalCode: 80361 · addressCountry: ID |
| **Plus Code** | 65Q9+8W Kedonganan, Badung Regency, Bali |
| **Coordinates** | -8.761704, 115.169840 |
| **Phone and WhatsApp (display, local)** | 0819-9911-7551 |
| **Phone and WhatsApp (display, international)** | +62 819 9911 7551 |
| **WhatsApp link** | `https://wa.me/6281999117551` (digits only, no plus, no spaces) |
| **Call link** | `tel:+6281999117551` |
| **Schema `telephone`** | `+6281999117551` |
| **Hours** | Daily 10:00 to 23:00 |
| **Email** | newdewatacafebali@gmail.com (given by Weida 2026-12-12; WhatsApp stays the main channel) |
| **GoFood** | https://gofood.link/a/S58nACm (listed as "New Dewata Bali", given by Weida 2026-12-12) |
| **Instagram** | https://www.instagram.com/newdewatacafe_/ (handle `@newdewatacafe_`, note the trailing underscore) |
| **YouTube** | https://www.youtube.com/@dewatacafe67 |
| **TikTok** | https://www.tiktok.com/@newdewatacafe (handle `@newdewatacafe`, no underscore, unlike Instagram `@newdewatacafe_`) |
| **Facebook** | https://www.facebook.com/newdewatacafebali (page name ends in `bali`; handles differ across platforms, copy each exactly) |
| TripAdvisor | [TBD] (a reviewer mentioned TripAdvisor reviews exist; find and claim the listing) |

Social links go in `site.ts` `social` (use `null` for TBD) and in the schema `sameAs` array. Check that each profile shows the same name, address, phone and website, and that the Instagram bio links to the site (later: to the WhatsApp booking form with a UTM tag).

Rules: show the local format `0819-9911-7551` on Indonesian pages and the international `+62 819 9911 7551` on English pages; both are the same number. Never show a different number or a shortened address. The old site wrote "Jl. Pantai Kedonganan, Jimbaran Bay, Badung, Bali" and must not be reused. Keep these values in `src/data/site.ts` only.

## A. Overview

**Business:** The New Dewata Cafe — seafood restaurant on the beach at Jimbaran Bay, Bali.
**Tagline:** "Best Dinner in Jimbaran Bali" · "A new taste, a new Dewata experience."
**Address:** Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361 (marketed as "Jimbaran Bay"; see NAP note in §B below)
**Phone / WhatsApp:** +62 819 9911 7551
**Domain:** dewatacafe.com (canonical; use for canonical URLs, sitemap, JSON-LD `url`, and OG tags)
**Google Maps / Google Business Profile (snapshot 2026-12-05):**
- Listed name: **New Dewata Cafe** · category: Seafood restaurant · logo descriptor: "Seafood Restaurant & Bar"
- Rating: **4.1** from **68** reviews (refresh before publishing; never hardcode stale numbers)
- Price: **Rp 250.000+ per person** (crowd-reported by 13 people, not official)
- Address on Maps: Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361
- Plus Code: **65Q9+8W Kedonganan, Badung Regency, Bali**
- Phone on Maps: 0819-9911-7551 (same number as the site)
- Hours: **open every day, 10:00 to 23:00** (confirmed by owner 2026-12-05)
- Services: Dine-in, Takeaway, No-contact delivery
- Website field on the listing is **empty**; set it to https://dewatacafe.com (see §8)
- Maps short link: https://maps.app.goo.gl/VY3VTxLD8ndKQjbY9
- Coordinates (from the embed): **lat -8.761704, lng 115.169840**
- Google feature ID: `0x2dd2450030ecb33d:0x54c06969529a564b` (not the `ChIJ` place ID; get that from the Places API or GBP if schema or reviews need it)
- Payments accepted (**confirmed by owner image 2026-12-05**): QRIS, Mandiri, BRI, JCB, Visa, Mastercard. Cash, bank transfer and deposit rules for groups [TBD]

**What the site is:** the official marketing and reservation-lead site. It exists to turn searchers ("jimbaran seafood dinner", "paket makan malam jimbaran") into WhatsApp reservations.

**What the business sells:**
- Seafood dinner on the beach with sunset views and wave sounds.
- A Balinese Dance show during dinner.
- Group dinners: family, company, birthday, wedding party, gala / welcome dinner.
- Special menus and set menus (2026 editions).
- Combo with Bali tours and private transport.

## B. Google Maps Findings & Actions

| Finding | Action |
|---|---|
| Listing has **no website** | Add https://dewatacafe.com to the GBP (client owner action) |
| Site footer says "Jl. Pantai Kedonganan, Jimbaran Bay"; Maps says "No.1100, Kedonganan, Kec. Kuta" | **NAP mismatch.** Use the full Maps address as the canonical address in footer, JSON-LD and `/maps`. Keep "Jimbaran Bay" as the marketing area name in copy |
| Rating 4.1 / 68 reviews, below typical competitors | Reviews section: show real Google rating; add a "Leave a review" link and QR flow for guests; reply to reviews |
| Price Rp 250.000+ is crowd-reported | Publish official "from" price only after client confirms; use it in `priceRange` |
| Dine-in, Takeaway, No-contact delivery listed | Confirm with client if takeaway/delivery are real; v1 site does not take orders (§14) |
| Peak times: Saturday evening busy | Add "book ahead on weekends and in high season" to booking copy |
| Plus Code 65Q9+8W available | Show on `/maps` as a landmark-free locator |

Schema: `aggregateRating` (4.1 / 68) may be included only if it matches the live Google data at publish time; otherwise omit.

## C. Google Business Profile Attributes (snapshot 2026-12-05)

These come from the Google listing. They are self-declared and some conflict with the site copy, so **the client must confirm each one before it appears on the site**. Items that conflict or look doubtful are marked ⚠.

| Group | Listed on Google |
|---|---|
| Accessibility | Wheelchair-accessible car park, entrance, seating, toilet; assistive hearing loop ⚠ (beach venue; verify) |
| Service options | Dine-in, outdoor seating, takeaway, delivery, no-contact delivery, on-site services |
| Popular for | Lunch ⚠, dinner, solo dining. (Site only promotes dinner and sunset) |
| Dining options | Brunch ⚠, lunch ⚠, dinner, dessert, catering, seating, table service |
| Offerings | Alcohol, beer, cocktails, wine, spirits, coffee, vegetarian options, organic dishes ⚠, salad bar ⚠, quick bite ⚠ |
| Amenities | Bar on site, toilet, gender-neutral toilets, free Wi-Fi |
| Atmosphere | Casual, cosy |
| Crowd | Family friendly, groups, tourists |
| Planning | Accepts reservations |
| Payments | Credit cards, debit cards, NFC mobile payments |
| Children | Good for kids |
| Parking | On-site parking, free parking lot, free street parking, free multi-storey car park ⚠ (unlikely at a beach venue) |
| Pets | Dogs allowed (inside and outside) ⚠ (confirm; unusual for a restaurant) |

### How to use this

- **Do not copy the list onto the site as fact.** Publish only what the client confirms. A wrong claim (for example "wheelchair accessible" or "dogs allowed") causes real guest problems and bad reviews.
- **Fills §12 gaps:** payments are card, debit and NFC mobile payments. The logos shown still need the client's list (for example Visa, Mastercard, QRIS).
- **Home / About:** add an "Amenities" strip with confirmed items (alcohol and cocktails, free Wi-Fi, parking, family friendly, groups, accepts reservations).
- **Schema (`Restaurant`):** map confirmed items to `acceptsReservations: true`, `paymentAccepted`, `servesCuisine`, `amenityFeature` (Wi-Fi, parking, wheelchair access) and `petsAllowed`.
- **Positioning:** the listing says lunch and brunch, but the brand is dinner and sunset. Ask the client whether the restaurant serves lunch and whether the site should mention it. Default: dinner-first.
- **Cleanup for the client:** the listing has duplicated and over-broad attributes (four parking types, three dog options). Ask them to trim these in Google Business Profile so Maps and the site agree.
- **Open questions added:** (7) Is lunch or brunch really served? (8) Which accessibility and pet claims are true? (9) Is alcohol served on the beach tables, and are corkage or drink packages offered with group dinners?

## D. Google Maps Embed (use this on `/maps`)

Provided by the owner 2026-12-05. Use as an Astro component with lazy loading and a title for accessibility.

```html
<iframe
  title="New Dewata Cafe on Google Maps"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.258792549763!2d115.16984012622399!3d-8.761704400151762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2450030ecb33d%3A0x54c06969529a564b!2sNew%20Dewata%20Cafe!5e0!3m2!1sen!2sid!4v1796445080124!5m2!1sen!2sid"
  width="600" height="450" style="border:0;" allowfullscreen=""
  loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
```

- Directions deep link: `https://www.google.com/maps/dir/?api=1&destination=-8.761704,115.169840` (verify it opens the business, or use the short link above).
- Open-in-Maps link: https://maps.app.goo.gl/VY3VTxLD8ndKQjbY9
- Wrap in a click-to-load or lazy block so the page stays fast (the iframe is third-party).
- Replace the old site's name-search embed.

## E. Hours (confirmed)

**Daily 10:00 to 23:00** (owner, 2026-12-05). Use in the footer, `/maps`, JSON-LD `openingHoursSpecification` (all 7 days) and the GBP. Note: dinner and sunset arrival guidance (before 17:30) is separate from opening hours.

## F. Place & facilities (confirmed by the owner in chat, 2026-12-06)

- Capacity: up to **800 guests**.
- Parking: **20 large buses** (owner corrected from 2, 2026-12-06), **100+ cars**.
- Toilets: **11**. Prayer room (musala): **yes**.
- **Halal** (owner statement; ask whether there is a certificate before writing "certified").
- Alcohol: **yes** (bar; beer, wine, cocktails are on the menu).
- Wi-Fi: **yes**.
- Seating: **room near the beach and outdoor on the beach**; **group areas both outdoors and indoors**.
- Entertainment: **Balinese dance every day**.
- Baby chairs: **yes**. Pets: **allowed**.
- Accessibility: owner wrote "tanggal only aksebilitas", read as "tangga only" (stairs only). **Not published**; never claim wheelchair access. Confirm the wording.
- Shown on the About page via `src/data/facilities.ts`. Still [TBD]: dance time and any fee, deposit and cancellation for groups, rain plan.
- **Reservation terms (owner, 2026-12-06):** **50% down payment**; cancellation and rescheduling at least **1 day before** (H-1), handled **by WhatsApp**.
- **Delivery (owner, 2026-12-06):** delivery zones are available; ordering via WhatsApp with **Gojek or an online driver**; **delivery fee depends on the area**. Zone list and fee amounts are [TBD]. Shown in `src/data/facilities.ts` (`policies`).
- **Added by the owner, 2026-12-06:** Balinese dance **every day at 19:00 WITA**; kitchen closes at **23:00**; outside **cake and light snacks allowed**, **outside drinks are charged** (amount [TBD]); **birthday decoration by WhatsApp**; accessibility confirmed as **stairs only** (shown as "Stairs only"; never claim wheelchair access).
- **Opened in 2010** (owner, 2026-12-06). Shown on the About page as "Sejak 2010". Other history (who founded it, any move or rename) is still [TBD].

## Reply languages (Weida, 2026-12-07)
Staff reply to guests in **English and Indonesian only**. No Chinese, Russian or Korean replies.

- **Area served (Weida, 2026-12-08):** almost all of Bali, especially around Jimbaran. This is not confirmation of delivery to all of Bali: delivery stays "selected zones" until the owner gives the zone list.
