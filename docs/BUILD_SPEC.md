# BUILD_SPEC — what the website must show

Companion to `docs/PRD.md` and `docs/reference/` (facts, menu, pricing, old-site audit) and `docs/COPYWRITING.md` (all copy) and `CLAUDE.md` (rules, tooling). This file says **what to build and display**. Facts come from `docs/reference/`, not from here. **Display first** (Phases 1-2); SEO and GEO come later (see `BACKLOG.md`). Build in the phase order below.

Legend: ✅ data available in PRD · ⏳ [TBD] needs client, build a placeholder.

## Global elements (every page)

- **Header:** logo ⏳ (wordmark text fallback "The New Dewata Cafe"), nav (Home, Packages, About, Maps), language switch EN / ID, "Reserve" button.
- **Sticky mobile bar:** WhatsApp (primary) · Call · Directions. Hidden on desktop or compact.
- **Footer:** name, canonical address ✅, phone ✅, hours (daily 10:00 to 23:00 ✅), nav, "Open in Google Maps" (link ⏳), social ⏳, "Copyright 2026 dewatacafe.com".
- **SEO per page:** unique title and description, canonical `https://dewatacafe.com/...`, `hreflang`, Open Graph image ⏳.
- **WhatsApp booking form (every CTA opens it):** spec in `docs/WHATSAPP_FUNNEL.md` (steps, fields, structured message, group variant, quick-chat link, measurement).
- **WhatsApp helper:** one function builds `https://wa.me/6281999117551?text=<encoded>` from a package name and optional date / guests.

## Phase 1 — Foundation (MVP)

### `/` Home
1. Hero: "BEST DINNER IN JIMBARAN BALI" / "NEW DEWATA CAFE" / "A NEW TASTE, A NEW DEWATA EXPERIENCE". Beach sunset photo ⏳, primary WhatsApp CTA, secondary "View packages".
2. Welcome copy (ID text in `reference/client-content.md`, provide EN translation).
3. Highlights: beach dinner at sunset, Balinese dance show, groups and events.
4. Packages teaser: Sets A–D and Family Sets as cards ✅ (prices from `menu.ts`, "+17% tax & service").
5. Group dinner banner linking to the group landing page.
6. Gallery ⏳ (about 11 images, lightbox) and **video strip**: 3 YouTube Shorts as click-to-load cards (`docs/reference/videos.md`).
7. Reviews (rules and candidate quotes in `reference/google-reviews-analysis.md`): the 4 verbatim guest reviews ✅ plus Google rating **4.1 / 68** ✅ (snapshot; label with date, refresh before launch).
8. "Why book with us" (5 points ✅), "Best time for dinner" (arrive before 17:30; book 2–3 days ahead in June–Aug and December ✅), "How to book" (4 steps ✅).
9. Accepted payments: BNI, BRI, JCB, Mastercard, QRIS, Visa ✅ (logos exist on old site; get originals).
10. Final reservation CTA.

### `/packages`
- **Group-size ladder** ✅ (Set Favorit 1 guest, Couple, Web 4, Web 10: menu reference §F, pending open question 18) plus **Seafood Sets A–D** ✅ and **Family Sets A–B** ✅ (`reference/menu-and-pricing.md` §A, §B): name, price + "+17% tax & service", item list with quantities, inclusions, WhatsApp button with set name pre-filled. Group size per set ⏳ (placeholder, do not guess).
- **Full menu** as shadcn `Tabs`: Seafood Sets · Non-Seafood ✅ (§20.2) · Vegetarian ✅ (§20.3) · Drinks ⏳ · A la carte seafood ✅ list only (§C, no prices; use "ask today's price"). Hide a tab until its data exists.
- Footnote: government tax and service charge 17% on all prices.

### `/maps`
- Google Map embed ✅ (embed code and short link in `reference/business-facts.md` §D), "Get directions" button, canonical address ✅, Plus Code **65Q9+8W Kedonganan** ✅, hours (daily 10:00 to 23:00 ✅), transport note (private transport available ✅), parking ⏳ (do not claim until confirmed).

### Data files (create now)
- `src/data/site.ts`: name, domain, NAP, phone, WhatsApp number, hours, links (typed, with `null` for [TBD]).
- `src/data/menu.ts`: all of `reference/menu-and-pricing.md`, prices as integers, EN/ID names, dietary tags.
- `src/data/reviews.ts`: the 4 verbatim reviews + Google rating snapshot with date.

### SEO base
`Restaurant` JSON-LD from `site.ts`/`menu.ts` (see `reference/business-facts.md` and `BACKLOG.md`), `sitemap.xml`, `robots.txt`, `aggregateRating` only if it matches live Google data.

### Deploy
Cloudflare Workers via Wrangler config. Use Cloudflare MCP to check account state. Confirm with the user before deploying. Attach `dewatacafe.com`.

## Phase 2 — Growth

- `/group-dinner-jimbaran`: SEO long-form (overview, inclusions, sample menus from the sets, event types: family, company, birthday, wedding, gala / welcome dinner; steps, FAQ, CTA). **No pricing beyond the published sets.**
- `/about`: story, setting, dance show, events. Facts only ✅/⏳ (founding year, owner, capacity are TBD).
- `/reservation`: form (name, date, guests, package, notes) that composes a WhatsApp message client-side.
- Bahasa Indonesia translation, `/id/`, `hreflang`.
- GA4 events: `whatsapp_click`, `call_click`, `directions_click` (with package name). Provider ⏳.
- Amenities strip with **client-confirmed** attributes only (`reference/business-facts.md` §C).

## Phase 3 — Scale

Event pages (wedding, birthday, gala), blog (Jimbaran sunset tips), tour-agent B2B page, optional Sanity CMS.

## Definition of done (per page)

- [ ] Content matches PRD; no invented facts; [TBD]s are marked placeholders
- [ ] Prices come from `menu.ts` with "+17% tax & service"
- [ ] Designed with `shadcn-taste`; shadcn theme untouched
- [ ] Looks right at 375px and 1280px; AA contrast; keyboard and focus OK
- [ ] WhatsApp CTA works and is reachable without scrolling on mobile
- [ ] Unique title/description, canonical, `hreflang`, schema valid
- [ ] APIs checked in Context7 before use
- [ ] `npm run typecheck` and `npm run lint` pass, results reported honestly

## Needs from client (running list)

Logo file (old site has one) · dish and venue photos · Maps URL / place ID · full weekly hours · group size per set · drinks, a la carte seafood and dessert menus · payment logos · social links · permission to publish reviews · confirmation of ⚠ attributes (`reference/business-facts.md` §C) · hosting details · analytics choice.
