# What is done and what is not (plain-language status)

Updated 2026-12-09. For Weida. Goal: more WhatsApp leads, customers and profit from Google, other search engines and AI assistants (ChatGPT, Gemini, Claude, Perplexity). Technical detail lives in `SEO_STATUS.md`, `PRIORITIES.md` and `BACKLOG.md`.

Legend: DONE in the code and built. TODO we can do now. OWNER needs the owner or Weida (not code). BLOCKED waiting on a fact. LATER decided for after launch.

## 1. On the website

### DONE
- Site live on `dewatacafe.com`, indexing on since 2026-12-07.
- 8 languages (Indonesian, English, Chinese, Russian, Korean, French, Japanese, Hindi), each page at its own URL, with `hreflang`.
- Pages: Home, Packages, Menu, Group, Agent, Romantic, Events, Reserve (WhatsApp form), FAQ, Gallery, Reviews, Map, About, Contact, Links, Privacy.
- Titles and descriptions per page and language, written from keyword research.
- Share images (Open Graph) per page and language, Instagram share kit.
- Structured data: `Restaurant`, `WebSite`, `FAQPage` (FAQ, Group, Events, Romantic, Menu, Packages), `BreadcrumbList` (inner pages), `Menu`, `MenuSection`, `MenuItem` and `Offer` with price in Rupiah and the 17% tax note.
- `robots.txt` (AI crawlers allowed), `sitemap-index.xml`, `llms.txt` (facts and page list for AI assistants).
- Answer-first fact blocks on Group, Romantic and Events, and a price question in the FAQ, so AI assistants can quote them.
- Phone speed: PageSpeed mobile 96 to 99, accessibility 100.
- WhatsApp tracking with source detection (including AI assistants).
- **New 2026-12-09:** the six group types on `/group` (tour, study tour, company, big family, community, birthday) are now tappable. Each opens WhatsApp with a message naming the group type, in all 8 languages (the message to the restaurant is Indonesian or English).
- **New 2026-12-09:** WeChat QR in the footer (all languages) and a large card on the Chinese contact page. Scan it with a phone to confirm it works.
- **New 2026-12-09:** cross-links between Packages, Group, Menu, FAQ, Map and Agent pages (shared `RelatedLinks` component).
- Image alt texts reviewed: already specific, left as they are.
- **New 2026-12-09:** hero photos of Menu and Packages swapped (Packages now shows 11 of the 12 menu-hero photos (the grill-brush photo was removed from the hero because it looks dirty; it is still in the gallery), Menu shows the 9 food photos). Crop position of the swapped slides not yet checked in a browser.

### TODO (can do now, no blocker)
1. **Getting-here block on `/map`**: drive times from the airport, Kuta, Seminyak, Ubud and Nusa Dua, with a Bali traffic range and a Grab or Gojek note. Waiting for the Chrome extension to connect so the times come from Google Maps, not from guesses.
2. **"How pricing works" block on `/menu`**: per-kg weighing, what is included, +17% tax and service, last-updated date.
3. **Sunset and "when to arrive" content** with real sunset times per month (public data).
4. Rich Results Test and Schema Markup Validator on the live URL.
5. Re-run the keyword refresh (README checklist).

### BLOCKED (needs owner facts)
- Group facts: capacity, bus parking, deposit, cancellation, commission and guide perks (agent page stays general until then).
- **Original photos for 5 package cards** whose cutouts are cut off at the image edge in the file itself: Set Couple, Set Menu 200K, Set Menu 250K, Set Web 4, Set Web 10. Favorit A, B, C are also small (512x384) and their right-hand vegetable plate and water bottle are clipped by a straight cut in the file (confirmed on screen 2026-12-09), so those three need originals too. **Decision 2026-12-09:** all package photos are shown as the originals (no zoom). We tried zooming Favorit A to C (1.25x to 1.55x), a taller card and a 3-column grid; zooming made the small 512 px photos blurry, so it was reverted. The blank background around the food and the straight cuts stay until tighter, larger originals arrive.
- Photos with faces need guest consent; larger originals and a vector logo.
- Balinese dance schedule and fire dance confirmation.

### Not doing (rules in `CLAUDE.md`)
- No blog, no CMS, no backend, no email contact, no forms that store guest data.
- No fake reviews, awards, discounts or scarcity; no "best", "fresh", "clean" claims in our own voice.
- No AI-generated food or people photos.

## 2. Off the website (the owner or Weida)

These move Google and AI results more than any page we build.

| Item | Status | Notes |
|---|---|---|
| Google Business Profile: category, description, services, photos, weekly posts, Q&A, website link with UTM | OWNER | Biggest local lever (Maps and Gemini) |
| Reviews: 4.1 from 68 is the weak point; ask guests (QR page `/review-qr` exists), reply to every review specifically | OWNER | Print the QR for tables |
| Bing Places (ChatGPT search uses Bing) | OWNER | Free, web-based |
| Apple Business Connect (Apple Maps, Siri) | OWNER | Web-based (businessconnect.apple.com), needs an Apple Account, not an iPhone; verify current rules at sign-up |
| Claim TripAdvisor | OWNER | ChatGPT and Perplexity cite it often |
| Search Console and Bing Webmaster Tools | OWNER / Weida | Alerts go to Weida, not the owner's email |
| GA4 and GTM accounts and tags | TODO | Tracking code is ready, accounts are not |
| Redirect or recover `thenewdewatacafe.com` | OWNER | Old domain still holds the brand ranking |
| WhatsApp Business: labels, quick replies, away message | OWNER | Closing speed matters |
| Mentions from tour agents and Bali travel sites linking to `/agent` | LATER | |
| Google Ads test | LATER | Ask before any spend |

## 3. High impact, high effort (next round)

1. Separate group-type pages (school trip, company outing, family reunion, wedding party), 8 languages each. Worth it when Search Console shows demand.
2. Sunset dinner landing page with real photos.
3. Dish pages (lobster, prawn, grilled fish) with prices from `menu.ts`.
4. Review growth from 68 to several hundred.
5. Deposit or prepay flow for groups (owner decision).
6. Short videos for the site and socials.

## 4. Last checks (2026-12-09)
`npm run typecheck` 0 errors, `npm run lint` clean, `npm run build` 130 pages. Not yet checked in a browser at 375 px and 1280 px: the new tappable group cards and cross-link rows. Not deployed.
