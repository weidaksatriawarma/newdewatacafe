# PRD — The New Dewata Cafe Website

> Status: **Draft v0.1** · Last updated: 2026-12-05
> Items marked **[TBD]** are open: info not yet supplied by the client. Do not invent them during implementation.

---

## 1. Overview

**Business:** The New Dewata Cafe — seafood restaurant on the beach at Jimbaran Bay, Bali.
**Tagline:** "Best Dinner in Jimbaran Bali" · "A new taste, a new Dewata experience."
**Address:** Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361 (marketed as "Jimbaran Bay"; see NAP note in §8)
**Phone / WhatsApp:** +62 819 9911 7551
**Domain:** dewatacafe.com (canonical; use for canonical URLs, sitemap, JSON-LD `url`, and OG tags)
**Google Maps / Google Business Profile (snapshot 2026-12-05):**
- Listed name: **New Dewata Cafe** · category: Seafood restaurant
- Rating: **4.1** from **68** reviews (refresh before publishing; never hardcode stale numbers)
- Price: **Rp 250.000+ per person** (crowd-reported by 13 people, not official)
- Address on Maps: Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361
- Plus Code: **65Q9+8W Kedonganan, Badung Regency, Bali**
- Phone on Maps: 0819-9911-7551 (same number as the site)
- Hours: open, **closes 11:00 pm** (full weekly hours [TBD])
- Services: Dine-in, Takeaway, No-contact delivery
- Website field on the listing is **empty**; set it to https://dewatacafe.com (see §8)
- Maps URL / place ID: [TBD]

**What the site is:** the official marketing and reservation-lead site. It exists to turn searchers ("jimbaran seafood dinner", "paket makan malam jimbaran") into WhatsApp reservations.

**What the business sells:**
- Seafood dinner on the beach with sunset views and wave sounds.
- A Balinese Dance show during dinner.
- Group dinners: family, company, birthday, wedding party, gala / welcome dinner.
- Special menus and set menus (2026 editions).
- Combo with Bali tours and private transport.

## 2. Goals & Success Metrics

| Goal | Metric | Target |
|---|---|---|
| Drive reservations | WhatsApp click-throughs / call taps per month | [TBD baseline] → +X% |
| Rank locally | Google Maps / local-pack position for "seafood Jimbaran", "dinner Jimbaran" | Top 3 [TBD] |
| Rank for group dinner | Organic landing sessions on the group-package page | [TBD] |
| Fast mobile experience | Lighthouse mobile performance | ≥ 90 |
| Trust | Reviews visible above the fold on the booking path | Yes |

**Primary conversion:** WhatsApp click (pre-filled message). **Secondary:** phone call, Google Maps directions.

## 3. Audience

1. **International tourists** (Australia, Uzbekistan and others per reviews). Language: English first.
2. **Domestic tourists / locals** (Indonesia). Language: Bahasa Indonesia.
3. **Group organizers**: tour agents, corporate event planners, wedding / birthday planners. They need group packages, headcount pricing, and a fast response.
4. **Couples**: romantic sunset dinner; may want decoration.

Most traffic is mobile and arrives from Google Search, Google Maps, and tour-agent referrals. **Design mobile-first.**

## 4. Tech Stack (existing repo)

- **Astro 7** (static output) + **React 19** islands only where interactivity is needed
- **Tailwind CSS 4**, **shadcn/ui** (Radix), HugeIcons, Inter variable font
- Tooling: ESLint, Prettier, `astro check`
- Hosting: [TBD] (Cloudflare Pages/Workers is a likely fit)
- CMS: none for v1. Content lives in typed data files under `src/data/` so the client can later move to a CMS (e.g. Sanity) without rework.

## 5. Information Architecture

Footer nav from the current site: **Home · Packages · About Us · Maps**.

| Route | Purpose |
|---|---|
| `/` | Home: hero, intro, special/set menu highlights, gallery, reviews, why-book-with-us, how-to-book, CTA |
| `/packages` | Special Menu 2026 + Set Menu 2026, each with a WhatsApp CTA |
| `/group-dinner-jimbaran` | SEO landing: "Paket Makan Malam Grup di Jimbaran Bali — Harga Terbaru, Menu Lengkap & Tips Booking 2026" (linked from the current homepage) |
| `/about` | Story, location, Balinese dance show, events (birthday, wedding, gala) |
| `/maps` | Embedded Google Map, directions, parking/transport notes, opening hours |
| `/reservation` | Reservation CTA and optional form → WhatsApp |

**Languages:** English (default) and Bahasa Indonesia. Use Astro i18n routing (`/` = EN, `/id/` = ID) with `hreflang`. Copy provided so far is mixed ID/EN; translate both ways during implementation. **[TBD: confirm EN default.]**

## 6. Page Requirements

### 6.1 Home
1. **Hero**: "BEST DINNER IN JIMBARAN BALI / NEW DEWATA CAFE / A NEW TASTE, A NEW DEWATA EXPERIENCE". A sunset beach photo or video, and a primary "Reserve via WhatsApp" button.
2. **Welcome**: "Selamat Datang di Official Website kami The New Dewata Cafe. Kami menyediakan berbagai macam olahan seafood dengan cita rasa khas kami yang tentunya cocok di lidah wisatawan lokal maupun mancanegara." and "Makan malam di pinggir pantai Jimbaran Bali dengan pemandangan Sunset nan Indah, deburan ombak dan tentunya Spesial Show Balinese Dance yang buat anda betah berlama-lama disini."
3. **Group-package banner** linking to the group dinner page.
4. **Reservation CTA block.**
5. **Special Menu 2026**: 4 cards, each with its own WhatsApp CTA (menu names, photos, prices [TBD]).
6. **Set Menu 2026**: 4 cards, each with its own WhatsApp CTA (names, contents, prices [TBD]).
7. **Gallery**: about 11 images (food, sunset, dance, events), lightbox.
8. **Guest reviews** (4 on the current site, see §7).
9. **Why book with us** (§7).
10. **Best time for dinner** and **How to book** (§7).
11. **Accepted payment** logos [TBD which].
12. **Footer**: name, address, phone, nav, copyright 2026.

### 6.2 Packages
Grid of Special Menu and Set Menu items. Each card: photo, name, description, price per person [TBD], minimum pax [TBD], and a WhatsApp button with the package name pre-filled.

### 6.3 Group Dinner landing (SEO)
Long-form page targeting group-dinner queries: package overview, inclusions, sample menus, event types (family, company, birthday, wedding, gala / welcome dinner), booking steps, FAQ, and a CTA. Content must be original and accurate. Pricing is **[TBD]** and must come from the client.

### 6.4 About
Short story of the restaurant, the Balinese dance show, the beachfront setting, and the event types. Facts only from the client **[TBD: founding year, owner, capacity]**.

### 6.5 Maps
Google Map embed, "Get directions" button (deep link), address, hours [TBD], transport notes (private transport available), and landmarks [TBD].

## 7. Content Inventory (supplied by client)

**Why book a Jimbaran dinner package with us**
- Transparent pricing (no hidden cost)
- Menu and decoration requests accepted
- Fast response and easy booking
- Can combine with a Bali tour
- Private transport support

**Best time:** Arrive before **17:30** for the best sunset. In high season (June–August and December) book at least **2–3 days ahead**.

**How to book**
1. Choose the package you want.
2. Set the date and number of guests.
3. Confirm the booking.
4. Enjoy your romantic beachside dinner.

Booking via phone / WhatsApp: +62 819 9911 7551.

**Guest reviews (verbatim; confirm permission and attribution before publishing)**
1. *Perth, Western Australia*: "Beautiful 10 out of 10. Very good here, Nice Seafood Nice People, Beautiful atmosphere and a good price, beautiful, thank you."
2. *Uzbekistan*: "Enjoy Moments from Uzbekistan at Jimbaran Bay Bali. When happy, dancing, music & good vibes meet into one."
3. *Group dinner*: "Best place for dinner group with Balinese dance at Jimbaran Bay. Looking for a place for dinner group, family / company, this is the right choice."
4. *Events*: "Birthday dinner, wedding party, gala / welcome dinner in one place. We really enjoyed the atmosphere at this location. It was great, having dinner on the beach with the sunset and the waves."

> Fix on the new site: the original has the typo "RIVIEW"; use "Reviews". Do not fabricate star ratings or counts. Use the real Google rating once supplied.

## 8. Google Maps & Local SEO (planned phase)

Client direction: start from the business name and Google Maps, then expand. Needed from client: **[TBD]**
- Maps URL / place ID and full weekly hours (closing 11 pm is known)
- Existing NAP (name, address, phone) on other listings (TripAdvisor, Instagram, etc.). It **must match** the site exactly.

Implementation:
- `Restaurant` JSON-LD (name, address, geo, phone, `servesCuisine: Seafood`, `openingHoursSpecification`, `priceRange`, `sameAs`, `hasMap`, `aggregateRating` only with real data).
- `<title>` and meta descriptions per page, targeting "Seafood Dinner Jimbaran", "Jimbaran Bay Dinner", "Paket Makan Malam Jimbaran".
- Embedded map on `/maps`; "Open in Google Maps" links on the footer and CTA.
- Link the Google Business Profile to the site and add UTM tags to track GBP-origin clicks.
- Image alt text in the language of each locale, with descriptive filenames.
- `sitemap.xml`, `robots.txt`, canonical URLs, `hreflang`, Open Graph / Twitter images.
- Reviews page or section that mirrors real Google reviews (with consent).

## 9. Conversion Design (WhatsApp-first)

- Sticky mobile CTA bar: **WhatsApp · Call · Directions**.
- Every package card has its own pre-filled message, e.g. `https://wa.me/6281999117551?text=...` with package name, date and guest count placeholders. **Verify the number format**: +62 819 9911 7551 → `6281999117551`.
- Optional reservation form (name, date, pax, package, notes) that composes a WhatsApp message client-side. No backend or PII storage in v1.
- Track clicks (GA4 events: `whatsapp_click`, `call_click`, `directions_click`) with package name as a parameter. Analytics provider **[TBD]**.

## 10. Design Direction

- **shadcn theme is LOCKED: do not change it.** Use the project's existing shadcn preset (`bbVKEbY`, base `radix`, style `radix-maia`, neutral/black base color, HugeIcons). The preset is already installed (`components.json`, `src/styles/global.css`). Do **not** re-run `shadcn init`, edit the theme tokens (`--primary`, etc.), or swap the preset. Build all UI from shadcn components in this black/neutral look; add accent only through content (photography), never by retheming.
- Original setup command, for reference only: `npx shadcn@latest init --preset bbVKEbY --base radix --template astro --pointer`.
- Make sure the shadcn skill is installed before UI work: `npx skills add shadcn/ui`.
- Photography-led: hero and gallery carry the page; no stock food photos if real ones exist.
- Clear type hierarchy, large tap targets, high contrast over images.
- Balinese motifs used sparingly (dividers, section accents). Must feel respectful and not like clip art.
- Accessibility: WCAG AA contrast, keyboard-accessible lightbox, alt text, `prefers-reduced-motion` respected.

## 11. Non-Functional Requirements

- **Performance:** LCP < 2.5s on mobile 4G; responsive images (AVIF/WebP, `srcset`), lazy-load below the fold, no render-blocking third-party scripts.
- **SEO:** see §8. Server-rendered/static HTML for all content.
- **Privacy:** no PII stored. Cookie/consent banner only if analytics requires it.
- **Reliability:** static hosting, no runtime dependency except the Maps embed.
- **Browser support:** last 2 versions of Chrome, Safari, Firefox, Edge; iOS Safari and Android Chrome are priority.

## 12. Assets & Info Needed from Client

| Item | Status |
|---|---|
| Logo (SVG / PNG) | [TBD] |
| Photos: food, restaurant, sunset, dance, events (high-res) | [TBD] |
| Special Menu 2026 and Set Menu 2026: names, contents, prices | [TBD] |
| Opening hours, last-seating time, capacity | [TBD] |
| Group package pricing, minimum pax, deposit/payment rules | [TBD] |
| Accepted payment methods (logos) | [TBD] |
| Google Maps / GBP link and rating | [TBD] |
| Social links (Instagram, Facebook, TikTok, TripAdvisor) | [TBD] |
| Permission to publish the reviews and attribution | [TBD] |
| Dance show: schedule, duration, whether included in all packages | [TBD] |
| Tour combo and private transport: details and pricing | [TBD] |

## 13. Phased Roadmap

**Phase 1 — Foundation (MVP):** layout, design tokens, Home, Packages, Maps, footer, sticky CTA bar, WhatsApp links, base SEO + `Restaurant` schema, deploy.
**Phase 2 — Growth:** group-dinner landing, About, ID translation + `hreflang`, GA4 events, Google Business Profile alignment, reviews section with real data.
**Phase 3 — Scale:** event pages (wedding, birthday, gala), blog / tips ("Best time for Jimbaran sunset"), optional CMS (Sanity), tour-agent B2B page.

## 14. Out of Scope (v1)

- Online payment or deposit processing
- Table-availability engine or user accounts
- Delivery / online ordering
- A backend that stores reservation data

## 15. Open Questions

1. Is English the default language, or Bahasa Indonesia?
2. Where is dewatacafe.com hosted, and should the old TheNewDewataCafe.com 301-redirect to it?
3. Are prices public on the site, or "chat to get the price"? The current site routes every menu to WhatsApp, with no visible prices.
4. Is the group-dinner article an existing page whose content we migrate, or new content?
5. Which payment methods are shown in "Our Accepted Payment"?
6. Are there other languages worth adding (Chinese, Russian, Korean) given the tourist mix?

## 16. Source Notes

Content in §1, §6, and §7 was taken from the client's current site copy (pasted 2026-12-05). Wording was corrected for typos only in this document; the original text should be preserved as provided where marked "verbatim".

## 17. Google Maps Findings & Actions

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

## 18. Google Business Profile Attributes (snapshot 2026-12-05)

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

## 19. Menu Data: Seafood Family Set Menu (from printed menu photo, 2026-12-05)

Source: photo of the in-restaurant printed menu. Transcribed by reading the photo, so **the client must verify every number** before publishing. Prices are in IDR.

**Price note:** "Government tax and service charge **17%**" is added on top. The site must say "+17% tax & service" next to every price. Do not show these as final prices.

| | **Set Family A** | **Set Family B** |
|---|---|---|
| Price | Rp 2.500.000 (+17%) | Rp 2.000.000 (+17%) |
| Grill Lobster | 2 pcs | 1 pcs |
| Grill Fish | 2 pcs | 2 pcs |
| Grill Prawn | 20 pcs | 15 pcs |
| Grill Mussel | 20 pcs | 15 pcs |
| Calamari | 2 portions | 1 portion |
| Crab | 2 pcs | 1 pcs |
| Included | Soup, rice, vegetable, Balinese sauce, fruit, mineral water / tea | same |

Derived (for the client to confirm): with 17% added, A is about Rp 2.925.000 and B about Rp 2.340.000. Group size each set serves is **not printed**, so it is [TBD] (the "Family" name implies a shared table; ask for the pax count).

**Branding seen on the menu:** red background, white serif "SEAFOOD" heading, script "New Dewata Cafe" wordmark, and a small logo of a thatched hut with a sunset arc (orange, green, red). This is the **logo source**: ask the client for the original vector file. Note the menu's red conflicts with the locked black shadcn theme; use red only inside the logo and menu imagery, not as a site color.

**Product notes**
- This is the first real price data, so it replaces "prices [TBD]" for these two sets. It also contradicts the idea that every menu is "chat for price" (open question 3); the printed menu has public prices, so publishing them is likely fine. Confirm.
- The Packages page should show each set as a card: name, price with "+17% tax & service", item list with quantities, inclusions, photo (use the set photos from the menu if the client supplies originals) and a WhatsApp button with the set name pre-filled.
- Lobster, fish, prawn and similar items are usually priced by weight, so check whether quantities and prices change by market price.
- The photo is crooked, in low light and partly in shadow, so it is not usable as a website image. Ask for the original menu file and dish photos.
- This shows the "Special Menu" and "Set Menu" sections on the old site are probably a different, larger list. Still need: the Special Menu items, and any other sets (couple, kids, vegetarian).

**Open questions added:** (10) How many guests does each family set serve? (11) Are the 2026 prices still current, and do lobster quantities vary with market weight? (12) Are there other set menus (couple, group/gala, tour combo)? (13) Is the 17% always added, and can we show an all-in estimate?

## 20. Package & Menu Pricing (from printed menu photos, 2026-12-05)

Source: three more photos of the printed menu, transcribed by reading them (angled, shadowed, one with glare). **The client must verify every price and quantity before publishing.** All prices are IDR, and **every price has 17% government tax and service charge added on top**. Show "+17% tax & service" next to prices on the site.

This resolves the old site's "Set Menu 2026" (4 cards): they are **Sets A-D** below. The old "Special Menu 2026" (4 cards) most likely maps to the **Family Sets** in §19 plus other specials; confirm.

### 20.1 Seafood Set Menus (Sets A-D)

Every set includes: soup, rice, vegetable, Balinese sauce, fruit, mineral water / tea.

| Set | Name | Price (+17%) | Lobster | Fish | Prawn | Mussel | Calamari | Crab |
|---|---|---|---|---|---|---|---|---|
| A | **Dewata Romantic Dinner** | Rp 1.700.000 | 1 | 1 | 12 | 12 | 1 portion | 1 |
| B | **Dewata Deluxe Dinner** | Rp 1.500.000 | 1 | 1 | 10 | 10 | 1 portion | 1 |
| C | **Dewata Sunset Dinner** | Rp 1.300.000 | 1 | 1 | 8 | 8 | 1 portion | 1 |
| D | **Dewata Standar Dinner** | Rp 1.100.000 | 1 | 1 | 6 | 6 | 1 portion | 1 |

(Menu spelling "Standar" is Indonesian; use "Standard" in English copy.)

Together with §19, the full set ladder is: Family A Rp 2.500.000 > Family B Rp 2.000.000 > A Rp 1.700.000 > B Rp 1.500.000 > C Rp 1.300.000 > D Rp 1.100.000.

**Not printed, so [TBD]:** how many guests each set serves. Google shows "Rp 250.000+ per person", so the sets are likely for 1-2 people (the "Romantic" name suggests a couple), but **do not assume this**. Ask the client.

### 20.2 Non-Seafood Menu

**Fries**
| Item | Price |
|---|---|
| French Fries | 60.000 |
| Fish and Chips | 170.000 |
| Calamari and Chips | 200.000 |
| Chicken Nugget and Chips | 180.000 |
| Tiger Prawn (10 pcs) and Chips | 225.000 |

**Other**
| Item | Price |
|---|---|
| Peanuts | 10.000 |
| Angsio Tofu | 70.000 |
| Capcay (Chicken or Seafood) | 70.000 |
| Cah Kangkung | 30.000 |
| Cah Sayur Hijau | 30.000 |
| Tom Yum Seafood | 150.000 |
| Tom Yum Chicken | 140.000 |

**Spaghetti**
| Item | Price |
|---|---|
| Spaghetti Aglio Olio (chilli and garlic sauteed) | 100.000 |
| Spaghetti Bolognese (beef sauce) | 115.000 |
| Spaghetti Marinara (seafood sauce) | 125.000 |

**Fried Rice**
| Item | Price |
|---|---|
| Fried Rice Vegetable | 75.000 |
| Fried Rice Chicken | 85.000 |
| Fried Rice Seafood | 100.000 |
| Fried Rice Dewata (chicken, 2 satay, pickles) | 110.000 |

**Fried Noodle**
| Item | Price |
|---|---|
| Fried Noodle Chicken | 95.000 |
| Fried Noodle Seafood | 100.000 |
| Kwetiau (Chicken or Seafood) | 100.000 |

**Meat**
| Item | Price |
|---|---|
| Fried Chicken | 85.000 |
| Chicken BBQ | 85.000 |
| Chicken Satay (15 pcs) | 100.000 |
| Chicken Nugget | 100.000 |
| Ayam Ketumbar | 85.000 |
| Beef Satay (10 pcs) | 175.000 |
| Beef Black Pepper (printed "Black Paper") | 180.000 |

### 20.3 Vegetarian Menu

| Item | Description | Price |
|---|---|---|
| Buncis Szechuan (printed "Sczuan") | Sauteed beans, Szechuan style | 60.000 |
| Mix Green Salad | Lettuce, carrot, cucumber, white capsicum | 70.000 |
| Bola Tahu Crispy | Fried tofu, chilli and mayonnaise sauce | 70.000 |
| Tempe Nugget | Fried tempe, chilli and mayonnaise sauce | 70.000 |
| Steak Tempe | Tempe, BBQ sauce, vegetables, French fries | 85.000 |
| Jamur Crispy | Fried mushroom, chilli and mayonnaise sauce | 70.000 |
| Tumis Jamur | Mushroom sauteed with garlic | 70.000 |

### 20.4 Not yet captured

The photos show the **Seafood Family Sets, Seafood Sets A-D, Non-Seafood and Vegetarian** pages only. Still missing: **a la carte seafood** (priced by weight?), **drinks, beer, cocktails, wine**, **desserts**, **kids menu**, and anything on pages not photographed. Google lists alcohol, so a drinks page almost certainly exists.

### 20.5 How this changes the site

- **Packages page:** show Sets A-D and the Family Sets as cards (name, price + "+17%", item list with quantities, inclusions, WhatsApp button). Add a "Full menu" section with tabs: Seafood Sets, Non-Seafood, Vegetarian (later Drinks). Use shadcn `Tabs` and `Card`, no new theme.
- **Data model:** store menus as typed data in `src/data/menu.ts` (category > item > name EN/ID, description, price integer, tags such as vegetarian). One source feeds the page, the WhatsApp message and `Menu` / `Offer` JSON-LD.
- **Price display:** format as `Rp 1.700.000`, with "+17% tax & service" once per card. Optionally show an all-in estimate (price x 1.17) after the client agrees.
- **Dietary tags:** Vegetarian menu is real and printed, which supports the Google "vegetarian options" attribute in §18.
- **SEO:** "dinner set menu Jimbaran", "paket makan malam Jimbaran harga" can target the sets with real prices. Real published prices also back the "transparent pricing, no hidden cost" claim, as long as the 17% is shown clearly.
- **Price consistency:** the printed menu is the source of truth. If the client changes prices, update `menu.ts` only.

**Open questions added:** (14) How many guests does each of Sets A-D serve? (15) Are drinks, a la carte seafood and desserts available as photos or a file? (16) Is the "Special Menu 2026" on the old site the Family Sets, or a different list? (17) Are set prices fixed all year, including high season?
