# CONTENT_MANIFEST — What the Website Must Display (and Must Not)

The checklist an AI session uses when building any page. For each block: **what to show, where the facts come from, and status**. If a status is ⏳ or ⚠, build a clearly marked placeholder and report it; never fill the gap with plausible text.

Legend: ✅ confirmed (owner or verified) · 🟨 evidence only, owner must confirm · ⏳ missing [TBD] · ⚠ risky claim, restricted · ⛔ do not display

Sources live in `docs/reference/` (`business-facts.md` = BF, `menu-and-pricing.md` = MP, `google-reviews-analysis.md` = GR, `old-site-audit.md` = OS, `client-content.md` = CC). Copy rules: `COPYWRITING.md`. Form: `WHATSAPP_FUNNEL.md`. Layout: `BUILD_SPEC.md`.

---

## 1. Global (every page)

| Element | Display | Source | Status |
|---|---|---|---|
| Name | "New Dewata Cafe" (Google listing name) / "The New Dewata Cafe" (brand); pick one form and use it everywhere | BF | ✅ |
| Descriptor | "Seafood Restaurant & Bar" (from logo) | BF, logo | 🟨 confirm the bar |
| Tagline | "Best Dinner in Jimbaran Bali" and "A new taste, a new Dewata experience" (owner's own brand lines; not used as factual claims in body copy) | CC | ✅ |
| Logo | Header and favicon | ASSETS | ⏳ vector and white version needed; raster received |
| Address | Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361 | BF | ✅ |
| Plus Code / coordinates | 65Q9+8W Kedonganan; -8.761704, 115.169840 | BF | ✅ |
| WhatsApp / phone | 0819-9911-7551 on ID pages, +62 819 9911 7551 on EN pages; `wa.me/6281999117551`, `tel:+6281999117551` (canonical block: BF §0) | BF §0 | ✅ confirmed by Weida |
| Hours | Open daily 10:00 to 23:00 | BF | ✅ (owner) |
| Language | ID and EN, adaptive to device language, manual switch | PRD | ✅ |
| Maps | Embed and short link `https://maps.app.goo.gl/VY3VTxLD8ndKQjbY9` | BF §D | ✅ |
| Payments | QRIS, BNI, BRI, JCB, Visa, Mastercard (logos) | BF, ASSETS | ✅ (cash, transfer, group DP rules ⏳) |
| Social links | **YouTube: https://www.youtube.com/@dewatacafe67** ✅; **Instagram: https://www.instagram.com/newdewatacafe_/** ✅; **TikTok: https://www.tiktok.com/@newdewatacafe** ✅; **Facebook: https://www.facebook.com/newdewatacafebali** ✅; TripAdvisor ⏳ | ASSETS, `videos.md` | partly |
| Footer legal line | "© 2026 The New Dewata Cafe" (no domain claim until `dewatacafe.com` is bought) | PRD | ✅ |
| Sticky mobile bar | WhatsApp, Call, Directions (**no email option anywhere**) | WHATSAPP_FUNNEL | ✅ |
| Privacy note | Short page: no guest data stored; WhatsApp opens on the guest's own app; analytics description. Owner/legal to review | WHATSAPP_FUNNEL | ⏳ |

## 2. Home

| Block | Display | Source | Status |
|---|---|---|---|
| Hero | Outcome headline for a sunset dinner on the beach, place name, one WhatsApp CTA; photo: best real candidate `venue/venue-sunset-pink-sky-flag-beach` (1440px), or a better original when sent | COPYWRITING, ASSETS, `image-inventory.md` | ✅ copy by approval, 🟨 photo (resolution) |
| Welcome | Short intro (original ID text exists; write native EN) | CC | ✅ |
| Group banner | Link to group page | MARKET_STRATEGY | ✅ |
| Packages teaser | 3 to 4 sets with price and "+17%" | MP | 🟨 menu unconfirmed |
| Proof strip | Google rating and review count with date; real quotes | GR | ✅ reviews approved to publish (Weida, 2026-12-05); 🟨 refresh rating at launch |
| Why us | 5 owner points, restated as benefits | CC, COPYWRITING | ✅ |
| Best time | Arrive before 17:30; book 2 to 3 days ahead in June to Aug and December | CC | ✅ |
| How to book | 4 steps ending on the form | CC | ✅ |
| Dance show | Balinese dance during dinner; live music (one guest mention); fire dance (video title) | CC, GR, `videos.md` | ✅ dance, 🟨 live music and fire dance, ⏳ schedule |
| Video strip | 3 YouTube Shorts via click-to-load facade (#1, #2, #4) | `reference/videos.md` | 🟨 review first |
| Final CTA | Booking form | WHATSAPP_FUNNEL | ✅ |

## 3. Packages and menu

Build all entries from `src/data/menu.ts`. Each entry has `verified: true|false`. **Production build must fail or hide entries with `verified: false`** (release gate).

| Block | Display | Source | Status |
|---|---|---|---|
| Printed sets A to D (Dewata Romantic, Deluxe, Sunset, Standar) | Name, price, items and quantities, inclusions, +17% | MP §A to §B | 🟨 confirmed live? Family Set A seen in a guest review a month ago; others unconfirmed. Guests per set ⏳ |
| Family Sets A and B | same | MP §A | 🟨 (Family A Rp 2.5M corroborated by a review) |
| Green flyer sets (Favorit A to C, Couple, Web 4 pax, Web 10 pax) | per-person and group ladder | MP §F | 🟨 current? includes 17%? |
| Teal flyer sets (200k to 450k) | same | MP §G | ⏳ per person or per set unknown |
| Non-seafood, vegetarian, sides | tabs | MP §B, §D | 🟨 |
| A la carte live seafood | list only, **no prices**, CTA "ask today's price" | MP §C | ✅ list, ⏳ prices |
| Drinks, desserts, kids | tab hidden until data exists | MP §E | ⏳ |
| Price note | "Government tax and service charge 17%" on every price | MP | ✅ |

**Rule:** the three menu sources conflict (MP §H). Until the owner chooses, show **nothing as final** on a public site. A private preview URL may show `verified: false` entries with a visible "draft" flag.

## 4. Group dinner page (main market; Indonesian first)

| Block | Display | Source | Status |
|---|---|---|---|
| Who it is for | Tour groups, study tours, kantor gathering, family, community, birthday, wedding, welcome dinner | MARKET_STRATEGY | ✅ |
| Per-person price ladder | From confirmed menu only | MP | 🟨 |
| Capacity, private area, bus parking | Facts | owner | ⏳ **do not claim** |
| Halal / alcohol / prayer room | Facts | owner | ⏳ **do not claim** |
| Sample rundown | Arrive before 17:30, sunset, dinner, show, depart | CC | ✅ times, ⏳ show length |
| Payment, DP, invoice, cancellation | Rules | owner | ⏳ |
| Group photos and videos | Real; YouTube Shorts #2, #4, #3 embedded (after the price check on #3) | ASSETS, `videos.md` | 🟨 videos, ⏳ photos |
| Group quotes | "Cocok untuk gathering team dan acara keluarga" and similar, verbatim, with source | GR | 🟨 permission |
| FAQ | See §8 | | partly ⏳ |
| CTA | Domestic tour-group form variant | WHATSAPP_FUNNEL | ✅ |

## 5. Agent / guide page

Rate sheet request, how to book for a group, what the owner commits to. **All terms ⏳** (commission, driver and guide perks, seating written confirmation). **Do not publish commission or perk terms without the owner.** Add the "no steering, honest expectations" principle from `google-reviews-analysis.md` §11.

## 6. About and Maps

| Block | Display | Status |
|---|---|---|
| About | Setting (beach, Kedonganan), dinner and sunset, show, groups and events; owner story | ✅ setting, ⏳ story, founding year, capacity |
| Maps | Embed, directions, Plus Code, hours, arrival before 17:30, parking and transport | ✅ map and hours, ⏳ parking, 🟨 transport (private transport support was on old site) |

## 7. Reviews and proof

| Item | Rule |
|---|---|
| Rating | "4.1 on Google (68 reviews)" with the snapshot date, refreshed at launch. Do not hide that it is 4.1; do not claim more |
| Quotes | Verbatim, original language plus translation, source named, link to Maps, permission when possible |
| Candidate quotes | `GR` §8 (sunset, friendly staff, groups, feet in the sand) |
| The 4 original site reviews | Keep verbatim only if the owner confirms they are real guest reviews with permission |
| Negative reviews | Never delete or misrepresent. The site speaks to the worries honestly (price math, expectations, service rules) |
| ⛔ | The builder-named review, duplicated guide reviews counted twice, invented ratings |

## 8. FAQ (answer only with confirmed facts)

| Question | Answer source | Status |
|---|---|---|
| How much is dinner per person? | MP confirmed menu, +17% | 🟨 |
| What time should we arrive for sunset? | Before 17:30 | ✅ |
| Do we need to reserve? Groups? | High season 2 to 3 days ahead; groups message on WhatsApp | ✅ |
| Can you seat our group of N? Bus parking? | Owner | ⏳ |
| Is there a Balinese dance show? When? | Dance yes; schedule | ✅ / ⏳ |
| Vegetarian options? | MP §B vegetarian menu | 🟨 |
| Halal? Alcohol? | Owner | ⏳ |
| Payment methods? DP? | QRIS and cards ✅; DP ⏳ | partly |
| Do you offer decoration, tour combo, private transport? | Old site claims them; details | 🟨 / ⏳ |
| Cancel or change? | Owner | ⏳ |
| Is the price final? | +17% tax and service explained | ✅ |

## 9. WhatsApp booking form (display)

Fields, steps, message format, ref code and group variants: `WHATSAPP_FUNNEL.md` §3 to §4. Package list in the form comes from `menu.ts` (only verified or draft-flagged entries). Preview of the final message is always shown before sending.

## 10. ⛔ Do NOT display

- Any price, set, quantity, capacity, policy or attribute not confirmed in the reference files (production)
- The Google price label "Rp 250.000+ per person" (crowd-reported)
- Staff or owner personal names (a first name appears on a flyer and in reviews) without consent
- Unconfirmed Google attributes: hearing loop, multi-storey parking, dogs inside, lunch or brunch promotion, organic dishes, salad bar (BF §C)
- Own-voice claims of "fresh", "clean", "hygienic", "best", "number one"
- Guarantees, discounts, strikethrough prices, fake scarcity or countdowns
- Stock or AI-generated images as real (Unsplash placeholders only in preview, all replaced before launch)
- Video #3 ("harga spesial") until its price or offer is verified; video #5 (third-party personality) outside About / gallery, and only with permission
- Images with recognisable faces without confirmed consent; the rose-petal photo with guest names; the photo with a neighbouring restaurant's sign; the old promo poster; phone screenshots and watermarked or frame-overlay images (`reference/image-inventory.md`)
- Real guest names or photos from reviews without permission
- The old site's typos ("RIVIEW", "Austalia")
- `dewatacafe.com` as a live domain before it is bought
- Any email address, `mailto:` link, email form or newsletter signup (the owner does not read email; WhatsApp only)
- API keys, `.env` values, analytics IDs in client code or the repo

## 11. Data files that carry this content

| File | Holds |
|---|---|
| `src/data/site.ts` | Name, descriptor, NAP, phone and WhatsApp, hours, Maps links, social (null if TBD), payments |
| `src/data/menu.ts` | Every set and item: names EN/ID, price (integer IDR), items, inclusions, guests, `verified`, tags, image ref |
| `src/data/reviews.ts` | Verified quotes (original + translation, source, link, permission flag), rating snapshot with date |
| `src/data/gallery.ts` | Images with alt EN/ID, `placeholder`, credit |
| `src/data/faq.ts` | Questions and answers EN/ID with `status` |
| `src/data/i18n/` | UI strings in ID and EN |

## 12. Completion check for a page

- [ ] Every block above for that page is present or has a marked placeholder
- [ ] No ⛔ item appears
- [ ] Every number comes from a data file
- [ ] Both languages read naturally
- [ ] The "Needs from client" list is updated in the final message
