# CHANGELOG and Decision Log

Newest first. This is how we remember **what we did, why, and what we learned**. Add an entry at the end of every working session or when a decision is made. Keep entries short and factual.

Format: **Date. Title.** What changed. *Why.* Follow-ups.

---

## 2026-12-17: contact answers for AI assistants

- **Why:** a web search for the restaurant's phone or WhatsApp number returned only +62 361 704050, from a user-added Vymaps listing dated 2013. Our official number did not appear.
- **Built:** six short contact questions by need (number, table, group and event, agents and drivers, delivery, which contact is official) on `/contact` in all 8 languages with matching FAQPage JSON-LD (`src/data/contact.ts`); four `contactPoint` entries in the Restaurant schema; "Who to contact, by need" section in `llms.txt`. No email in schema.
- **Confirmed by Weida 2026-12-17:** +62 361 704050 is not the restaurant's number; the only official number is +62 819 9911 7551 (WhatsApp). Never publish 704050. Open: ask Vymaps to correct or remove https://vymaps.com/ID/DEWATA-CAFE-2049143/.


## 2026-12-16: agent and guide pages, B2B keyword check

- **Keyword check (Google Autocomplete, competitor pages):** agents and guides do not search Google for "restaurant for tour groups". No autocomplete exists for agent, guide, commission or partnership queries. Real group demand shows only as "tempat makan rombongan di bali", "rumah makan untuk rombongan bus di [city in Java]" and "paket outing kantor bali". Conclusion: this channel is reached by WhatsApp and outreach; the pages are the link we send (rows added to `seo-research/keywords-master.csv`). Google Keyword Planner not re-run (needs the browser session).
- **Competitors (Jimbaran):** Bawang Merah, Jaansan, Cuca and a booking site state capacity, parking, minimum group, deposit, notice and a written terms list. Nusantara (Nuanu) publishes a 10% agent commission and a free driver and guide meal. We do not copy this: those terms are the owner's decision.
- **Built:** `/agent` rewritten and new `/guide` (ID and EN own text, other languages show English). Both use only owner-confirmed facts (800 guests, 20 buses, 11 toilets, prayer room, halal, dance 19:00, 50% down payment, change by H-1). Text in `src/data/partner.ts`; shared layout `PartnerPage.astro`; WhatsApp message is a fill-in checklist; FAQPage schema; llms.txt, sitemap, hreflang, share image reuse. Old `ag` strings removed from all 8 locale files.
- **Placeholder, needs the owner:** commission, driver and guide perks, group minimum, rate sheet PDF. The pages say terms are discussed on WhatsApp. Also confirm the three promise lines ("we only promise a table position once confirmed on WhatsApp", "guests choose for themselves", "tell guests the price before arriving").
- **Rating** on the site set to 4.2 from 70 (`src/data/site.ts`, snapshot 2026-12-08), approved by Weida. Old 4.1/68 text remains in older docs as history.
- **`/events` title and description (ID, EN)** now name "gathering kantor" and "outing kantor" (Autocomplete: paket outing kantor bali, gathering kantor di bali). Other languages unchanged.
- **Online down payment (decided by Weida 2026-12-16):** the 50% DP is paid online, details sent by staff on WhatsApp, proof sent back in the same chat. No payment gateway, no backend, no account numbers or QR on the site. Written on `/agent` and `/guide` (ID, EN). Still open for the owner: which methods (QRIS, bank transfer), the account name, who sends the details and how fast, and whether DP applies to every booking or only groups and high season. Group page and main FAQ still say "50% when you book".
- **Language audit (2026-12-16):** all 17 page types exist in all 8 languages. `/agent` and `/guide` show English in zh, ru, ko, fr, ja, hi (known, intended for now). `/review-qr` is Indonesian only (internal). New `docs/I18N_COVERAGE.md` and `scripts/check-i18n.py` (pages x languages, untranslated pages, stray Indonesian).
- **AI recommendation research (2026-12-16):** new `docs/GEO_AI_RECOMMENDATION.md` (evidence from Bali and US studies, per-assistant index and crawler, ranked actions). Main finding: review volume, a complete Google Business Profile, TripAdvisor and web mentions open the door; rating ranks inside it. Our weak points are 70 reviews, hours mismatch (10:00 vs 11:00), no TripAdvisor or Bing Places. Dola AI could not be verified.
- **AI tests and keyword volumes (2026-12-16, Brave Main):** Keyword Planner shows no volume for group, agent and outing terms ('seafood jimbaran' 1K to 10K only). ChatGPT named us 2nd for the Indonesian bus-group question and not for the English sunset question; Gemini and Perplexity did not name us. ChatGPT's map card showed our rating as 2.3. Details: `EVALUATION_LOG.md` §6.
- **Built for AI:** `/facts` fact sheet (ID, EN; 146 pages now), `ReserveAction` in the Restaurant schema, `llms.txt` fact-sheet link and last checked date, robots names Meta-WebIndexer, Applebot, bingbot, rating 4.2 from 73. `/facts` in the other six languages shows English headings (facts are translated); listed in `I18N_COVERAGE.md`.
- **Answer pages (approved by Weida):** `/plan` (sunset by month calculated with the NOAA formula for Jimbaran; drive times from Google Maps 2026-12-16; group evening plan from confirmed times; price range from `menu.ts`) and `/surabaya` (first per-city test page), footer links, `/facts` translated footer label in 8 languages. Text in `src/data/visit.ts`, `src/components/pages/VisitPage.astro`.
- **Deployed:** pushed to `main` as `314293c`; Workers Builds published it within about 5 minutes; `/facts`, `/guide`, `/plan`, `/agent`, `/en/surabaya`, `/zh/facts` return 200 and `llms.txt` shows the new line. IndexNow sent 160 URLs (HTTP 200). Google "Request indexing" sent later the same day for /facts, /agent, /guide, /plan, /surabaya (Brave profile "Hosting 2 Main").
- **Translations (Weida request):** `/agent`, `/guide`, `/plan`, `/surabaya`, `/facts` in zh, ru, ko, fr, ja, hi in `src/data/b2b/` (types in `shared.ts`). Keyword research first: zh, ru, ko already had a list; fr, ja, hi were new, so Google Autocomplete was run per language (rows added to `keywords-master.csv`). Result: real demand only for sunset time (zh, ko, fr, ja, ru), airport distance (fr, ru), price (ko), beach dinner (fr, ja). Nothing for group, agent or guide terms in any language and nothing at all in Hindi, so those pages use natural wording and no stuffed keywords. `check-i18n.py` now gives 0 findings. Fixed a 2-column fact grid that cut Russian words on phones.
- **More AI tests:** Meta AI did not name us. Copilot, Grok, Claude not tested (reasons in `EVALUATION_LOG.md` §6.1).
- Checks: typecheck, lint, build pass (162 pages). 375 px checked with an iframe test for `/plan`, `/facts`, `/guide`, `/surabaya`. Not yet looked at in a browser at 375 and 1280 px.

## 2026-12-13 (logo watermark on photos)

All 76 site photos now carry the logo, stamped into the file by `scripts/watermark.py` (low centre, so cropping on the site keeps it). Clean files are in `photo-originals/`; put new photos there and run the script. `make-og.py` reads the clean files because share images have their own logo. Videos and video posters are not stamped. *Why:* owner request, so nobody else can claim the photos.

## 2026-12-13 (package photo slider on Home)

Each package card on Home now has a slider with one photo per package (`SetPhotoSlider.astro`): swipe, arrows and dots, autoplay every 4 s while on screen, off with reduced motion. *Why:* guests see every set, not one photo per group. Typecheck, lint and build pass.

## 2026-12-12 (email and GoFood link)

GoFood also has its own button with the official logo (`GofoodButton.astro`; `src/assets/brand/gofood.svg` from Wikimedia Commons "Gofood logo.svg", public domain mark, trademark of Gojek) on Home hero, Menu, footer, Contact and Links. Added `newdewatacafebali@gmail.com` and the GoFood link to the footer, contact page, links page and `llms.txt`, with `email_click` and `gofood_click` events. *Why:* Weida asked; this replaces the "no email address shown" part of D38. Email forms, newsletters and email alerts are still out, and bookings still go to WhatsApp. Follow-up: someone must check that inbox. Also fixed: package prices with their unit ("/10 orang") were cut off on narrow phones; price and unit now wrap (Packages, Home), and the contact phone number no longer splits on tablets..

## 2026-12-09 (group-type cards, cross-links, status doc)

`/group` "Great for" cards (tour, study tour, company, big family, community, birthday) are now WhatsApp links with a message naming the group type (`wa.groupType(i)` in `i18n.ts`, all 8 languages; message in Indonesian or English). New `RelatedLinks` component: cross-links on Packages, Group, FAQ and Agent. Found that BreadcrumbList and Menu/Offer schema already existed, so `SEO_STATUS.md` was out of date and is corrected. New plain-language status file `WHAT_IS_DONE.md`. Typecheck, lint and build pass (130 pages); not yet checked in a browser or deployed. *Why:* Java group visitors search by trip type; this adds those words and a direct lead path without building 8-language pages yet. Open: getting-here block on `/map` waits for the Chrome extension (Google Maps traffic times); new `data-cta="group-type"` event not yet added to `ANALYTICS.md`.

## 2026-12-09 (Favorit photos)

Group page (`/group`): five owner videos added (sunset with live music, long tables with coconuts, long tables at dusk, coconut tables with neon wings, night dinner), compressed to 480 px, also in the Gallery. Video section is now a 3-column grid (8 videos + a WhatsApp tile). Packages hero slideshow now shows 6 photos only (menu photos 2, 5, 6, 8, 9 removed from the hero at Weida's request; they stay in the Gallery). Night group video shows faces: guest consent still to be confirmed.

Events page (`/events`): added **Anniversary** as a sixth event card (heart icon, 3x2 grid), in all 8 languages; the FAQ is two independent columns on desktop like `/romantic`. No new page for it: see the SEO note below.

SEO decision (advice given to Weida 2026-12-09, not yet built): no separate page per event type for now. Anniversary is already covered by the candle light page (`/romantic`) and now has a card on `/events`; a page per event type needs its own facts, photos and FAQ, and we have none confirmed for events beyond the general ones, so such pages would be thin and near-duplicates. Candidate for a later separate page: birthday dinner (real demand in `SEO_KEYWORDS.md`), only when the owner supplies event-specific facts and photos and Search Console shows impressions. Cheap step now: mention anniversary in the `/romantic` FAQ and meta description.

Candle light page layout, redone after Weida found the photo strip + lone video ugly: one bento right after the title (tall video left; wide sunset photo and two portrait photos right; phones stack 1 wide photo, video, 2 portrait photos), the CTA directly under it, no separate video section. FAQ on `/romantic` is two independent columns on desktop (opening one answer never moves the other). The "how it works" heading is sticky on desktop (`md:sticky md:top-32`) on Romantic, Group, Events and Agent, like Home already was. Earlier version: candle light page (`/romantic`): the old photo is replaced by three owner photos (a 3-up strip on desktop, a swipeable strip on phones) and one owner video (click-to-play, `preload="none"`, 2.9 MB, poster shown first). The video and photos are also in the Gallery under "for two". Alt texts translated into zh, ru, ko, fr, ja, hi. *Consent:* the night photo shows two guests' faces (as with other guest photos in the Gallery, "confirm guest consent before launch").

Decision by Weida (2026-12-09): Set Family A/B and Set Hawaii A/B are shown on the **Menu page only**, not on Packages, Home, the header package menu or the booking form's package list (flag `menuOnly` in `menu.ts`; `setsInGroup` leaves them out, `menuSetsInGroup` keeps them). The stand-in photos and the Hawaii/Family photo alts were removed, since no page shows a photo for them. Packages and Home are back to 10 sets in 3 groups (Home grid back to 3 columns); Menu and JSON-LD list all 14.

Menu page, re-checked against all 13 menu photos in the owner's Downloads folder ("foto menu dewata"): every printed line is on the site except the "Government tax and service charge 17%" footer (the site states it as +17% tax & service). Added: (1) a "Cooking request" block under Seafood per kg (Include: soup, rice, vegetable, Balinese sauce, fruit slice; Grill / Steam / Fried; six sauces), data in `seafoodKgInfo` in `menu.ts`, replacing the old one-sentence note; (2) the "Termasuk" (included) line under every set on the Menu page, not only Hawaii and Family. Translated into zh, ru, ko, fr, ja, hi (same strings also cover Hawaii and Family A/B names, photo alts and includes).

Four new sets from the owner's printed menu pages (photos sent 2026-12-09), in `src/data/menu.ts`: **Set Family B** Rp 2.000.000 and **Set Family A** Rp 2.500.000 (added to the Set Family group), and a new group **Set Hawaii** with Hawaii B Rp 900.000 and Hawaii A Rp 1.000.000. Items and quantities as printed; poster shows no per-person basis, so none is shown. Set Hawaii B calamari is 1 portion (confirmed on the clearer photo in the owner's Downloads folder, which also matches every other menu page: seafood per kg, cooking request and sauces, non-seafood, vegetarian, drinks, cocktails, mocktails, alcohol, dessert, shisha, firework). On the Menu page the "Termasuk" line now shows for Hawaii A/B and Family A/B. The menu now has 14 sets. They show on Packages, Menu, Home (grid is now 2x2), JSON-LD and WhatsApp messages. *Placeholder photos:* Family A and B use the Web 10 photo, Hawaii A the Web 4 photo, Hawaii B the Menu 350K photo (see TODO in `gallery.ts`). Group title and item names in the six extra languages fall back to English.

Update (same day, later): Set Menu 200K and 250K now share one owner photo (blue runner on a wooden table, logo tag bottom-left); Set Menu 350K and 450K have their own pink-cloth photos with a logo tag. Only Set Menu 200K and 250K were still on cut-outs, so no cut-out photos remain. Earlier update (same day): owner photos on a red cloth also replace Set Couple, Set Menu 350K, Set Menu 450K, Set Web 4 and Set Web 10 (1280x960, cropped to 4:3), so the red-background fallback now only remains for Menu 200K and 250K.

Owner's new photos for Set Favorit A, B and C replace the blurry 512 px cut-outs (`src/assets/packages/package-favorit-a|b|c.jpg`, 1280x960, cropped to 4:3 so the card shows exactly this crop: A and C lose about 15% top and bottom, B loses a little width). No blank background and no straight cuts. Shown on Packages and (C) on the Home group card. The other seven sets (Menu 200K, 250K, 350K, 450K, Couple, Web 4, Web 10) had cut-outs on a flat cream background; the background was replaced with a red cloth that imitates the Favorit photos (OpenCV GrabCut seeded from the cream colour, no AI model, nothing downloaded; a simple colour key first deleted cream food and left halos, so it was not used). Same size and file names, the old versions are in git history. Weida asked for this on 2026-12-09. Rough spots: Menu 350K still shows a light rim around the big plate and a few leftover herb fragments; edges stay jagged because the sources are small (512 to 920 px). *Better later:* real photos on a red cloth for these seven sets.

## 2026-12-09 (WeChat)

Chinese pages: the general WhatsApp chat buttons (hero, how-to-book, final, footer, menu, about, FAQ, gallery, map, reviews, links, header menu) and the mobile sticky bar are now WeChat buttons ("微信咨询订位") that open a dialog with the QR, steps (screenshot, scan from album) and a WhatsApp alternative, because WeChat has no link that opens a chat. Buttons with their own message (set, group, group type, romantic) and the WhatsApp card on the contact page stay WhatsApp; the booking form stays WhatsApp. Files: `WeChatDialog.astro` (layout, zh only), `CtaButton.astro` (switches by `/zh/` path and the general-chat href; `keepWhatsapp` opts out), `StickyBar.astro`, `track.ts` (`generate_lead` with `method: wechat_qr`). Decided by Weida 2026-12-09 ("tombol utama saja"). Astro dynamic tags checked in Context7.

Added the restaurant's WeChat QR (account "New Dewata Cafe Seafood", cropped from the owner's screenshot, `src/assets/brand/wechat-qr.png`). Shown in the footer of every language (small, with a caption in each language) and as a large card on the Chinese contact page only. Files: `src/data/wechat.ts`, `src/components/site/WeChatCard.astro`, `Footer.astro`, `ContactPage.astro`; line added to `llms.txt`. WhatsApp stays the main channel and the booking form still goes to WhatsApp; no email anywhere. OpenCV could not decode the dense WeChat QR (not even the original screenshot), so scannability is not verified by a tool: scan it with a phone once it is live. Astro `Image` usage checked in Context7 (`/withastro/docs`). The restaurant serves guests on WeChat too but recommends WhatsApp for bookings: a short line in all 8 languages (`wechat.recommend`) under the QR in the footer and on the Chinese contact card, which also has a WhatsApp button. Footer layout tidied after Weida's screenshot: phone, WhatsApp and WeChat icons centred with their rows, QR stacked above its caption (the column is narrow), account name no longer repeated under the QR. Footer address column (all languages) also lists WhatsApp (link, number) and WeChat (account name) next to the phone number. Ideas not done: WeChat on the Chinese Home and Reserve pages.

## 2026-12-09 (hero swap, package photos)

Removed the grill photo (fish brushed with spice, brush and grill look dirty) from the Packages hero at Weida's request: `menuSlides` in `gallery.ts` now skips index 1; the photo stays in the gallery (`images.menuGrill`) until Weida decides.

Package photos: tried zooming Favorit A to C (1.25x, 1.35x, 1.55x), a 5:6 card and a 3-column grid to hide the blank background and the straight cuts. Weida kept the original card style, then asked to go back to the original photos because the zoomed 512 px photos were blurry. Everything is reverted: no `fit` or `crop` left in `setImages`, Packages and Home show the originals. The live site still has the first 1.25x zoom (commit `592b80a`) until the next deploy. *Needs from client:* larger, tighter originals for Favorit A to C.

Hero slideshows of Menu and Packages swapped at Weida's request (`menuHeroSlides` added in `gallery.ts`; Packages now uses `menuSlides`). Checked all 10 package photos: Couple, Set Menu 200K and 250K, Web 4 and Web 10 are cut off at the edge in the file itself; Favorit A to C fill the card height, so zoom would clip them. Decision: leave as is, wait for the owner's original photos. Weida then showed Favorit A and B on screen: the right-hand plate and bottle are clipped in the file as well. Then at Weida's request Favorit A, B, C: zoom (125%, then 135%) still cut the spoon, onions and right-hand plates, so the Packages cards now use a taller card (5:6) with the photo trimmed on both sides (17% to 80% of its width) (`crop`); the Home card keeps a 135% zoom (`fit`). Checked on screen at desktop width (`fit` in `setImages`, used on Packages and Home) so the cut is out of frame. A closer grid check showed Couple, 200K, 250K and Web 10 are not visibly cut (my earlier list was too broad); only Web 4 touches the left edge. *Needs from client:* originals for Favorit A, B, C and Web 4.

## 2026-12-08 (Menu hero photos)

Menu page slideshow now uses 12 slides from the owner's 11 new photos (`src/assets/menu-hero/`): printed English text cropped off, the two-photo collage split, one focal point per slide, alt text in 8 languages. Also more space between the hero button and the slide dots (Menu, Packages, Home). The 12 new photos are also in the Gallery (first in the grid); every Home hero photo was already there. Committed and deployed on Weida's instruction, grilling photo and consent follow-ups still open. *Why:* Weida supplied the photos. Follow-ups: consent for recognisable guests and staff; ask for original-size files (these are 1024 px WhatsApp copies); stained tray visible in the grilling photo.

## 2026-12-08 (night, keyword gaps)

Titles and descriptions: `/en/romantic/` now carries "Bali" ("bali candle light dinner", India market), `/romantic/` carries "dinner romantis", `/fr/` title carries "restaurant". *Why:* gaps found when checking built pages against the Keyword Planner notes. Check in Search Console after 4 weeks.

## 2026-12-08 (night, link page photos)

`/links/` photo is now a slideshow of 13 newer photos (Menu slideshow and Home hero): changes every 4 s, swipe, arrows, dots. Older food shots removed from this page. *Why:* Weida asked for brighter, newer photos. Open: consent for photos with recognisable guests.

## 2026-12-08 (night, later): phone speed

Deployed `580f2b1`. PageSpeed mobile: home 99 (3 runs), packages 98, menu 96; accessibility 100. Trade-off: analytics starts after page load, so a visitor who leaves before that may not be counted. Numbers in `BING_AI_SEARCH.md`.

## 2026-12-08 (night): Bing, AI search, favicon, speed check

**Done:** deployed `03adf96` (`/links/`, Bing tag, IndexNow, longer descriptions) and `7bdbf09` (logo favicon, image alt text). Bing Webmaster Tools set up for `dewatacafe.com`; Cloudflare Crawler Hints on; PageSpeed mobile 99/93/100/100, then contrast, tap-target and logo-size fixes (deployed). Details in `BING_AI_SEARCH.md`.

**Found:** Bing's stored record had a DNS failure, its live test says the home page can be indexed; 0 AI citations; Edge is not signed in to Cloudflare (Brave is).

**Decisions:** no Microsoft Clarity for now; Crawler Hints terms accepted by Weida.

## 2026-12-08 (evening): deploy, Search Console, link page

**Done:** deployed `6c19f8a` (verified live). Search Console: sitemap resubmitted (was "Couldn't fetch" since 5 Dec, now Success), indexing requested for `/` and `/en/`; 0 pages indexed at that moment. Built `/links/` in 8 languages (WhatsApp first, pages, social accounts), footer link, tagged bio addresses (`ANALYTICS.md` §8). Link page not yet deployed. GA4 property `dewatacafe.com`: `generate_lead` key event, retention 14 months, signals off.

## 2026-12-08 (later): French, Japanese, Hindi; brand search; privacy law; ads ready

**Done (local, not deployed):** `/fr/`, `/ja/`, `/hi/` (8 languages, 122 pages); share images for fr and ja; layout fixes for long Japanese and Hindi text on Menu and Packages; llms.txt built from the language list; `WebSite` and `logo` schema; statistics off-switch on the privacy page and cross-border sentence; Meta, TikTok and Google Ads tags prepared behind a consent bar, all off until IDs are set (tested with dummy IDs, external requests blocked); docs `BRAND_SEARCH.md`, `PRIVACY_PDP.md`, `LEAD_PLAN.md`, `ANALYTICS.md` §7.

**Found:** `dewatacafe.com` is not indexed by Google yet; the brand search is led by the old site; the Google Business Profile has no website link; Google showed 4.2 from 70 reviews (site still says 4.1 from 68); PP 33/2026 applies from 16 January 2027.

**Decisions:** statistics stay on by default without a banner (legitimate interest, assessment written), denied by default in EEA/UK/CH; ads need consent everywhere. Not legal advice.

**Open:** see `TODO.md` C.

## 2026-12-08: package photos, language suggestion, share images, privacy text

**Done (local, not deployed):** cream background on the 10 package photos; Packages and Menu slideshows use the newer photos (no red-cloth shots); language suggestion bar; share images for zh, ru, ko; privacy policy without Draft or TBD text and indexable again; all 45 zh, ru, ko pages checked at 375 and 1280 px; fixed overlapping cards on the Russian group page and the Korean privacy date.

**Decisions:** unknown privacy facts (legal entity name, retention period) were left out, not invented.

**Open:** owner approval of the privacy text; legal entity name if one exists; native proofreading; red-cloth photos still in the Gallery.

## 2026-12-07: five languages, keyword research, GEO

**Done:** Simplified Chinese, Russian and Korean (all 15 pages each, 77 pages built); language menu with 5 flags; Keyword Planner research (`docs/seo-research/keyword-planner-2026-12-07.md`); keyword titles per language; price range and facilities in JSON-LD; price FAQ computed from menu data; `llms.txt` refreshed; booking script no longer ships every language (68 KB to 35 KB gzipped); header fixed at 768 and 1024 px (tablets now use the menu button).

**Decisions:** WhatsApp messages from zh, ru, ko pages are written in English with a Guest language line so staff can read them. Korean 맛집 not used (quality claim). zh, ru, ko share images reuse the English ones.

**Open:** native proofreading; mainland China cannot use WhatsApp without roaming or VPN; indexing switched on the same day (`PUBLIC_INDEXABLE=true`); privacy, 404 and QR pages stay noindex; Search Console not set up yet. Details: `docs/MULTILINGUAL_SEO_GEO.md`.

## 2026-12-05. Documentation phase (v0.2 docs set)

**Done**
- Restructured the PRD (v0.1 → v0.2). v0.1 is kept as `reference/_prd-v0.1-snapshot.md` for history.
- Split facts into `reference/`: `business-facts.md`, `menu-and-pricing.md`, `client-content.md`, `old-site-audit.md`.
- Wrote `COPYWRITING.md` (outcome selling, Hormozi-style with strict honesty rules), `WHATSAPP_FUNNEL.md`, `BUILD_SPEC.md`, `EXECUTION_PLAN.md`, `QUALITY_BAR.md`, `ASSETS.md`, `BACKLOG.md`, and root `CLAUDE.md`.
- Scraped the old site (thenewdewatacafe.com) and the Google Maps data.

**Decisions**
| # | Decision | Why |
|---|---|---|
| D1 | **Domain is `dewatacafe.com`** (old: `thenewdewatacafe.com`) | Owner statement |
| D2 | **Keep the shadcn preset `bbVKEbY` (radix-maia, black/neutral). Never re-theme or re-run init** | Owner statement; locks a consistent look and avoids overwriting config |
| D3 | **Display first, SEO and GEO later** | Owner direction; traffic is wasted if the page does not convert |
| D4 | **Everything goes to WhatsApp**, via a short structured booking form plus a quick-chat link | Owner wants high-quality, filtered, ready-to-close leads |
| D5 | **Copy is outcome-first (Hormozi-style) but honest:** no invented proof, guarantees, discounts or scarcity | Protects reviews and trust; guarantees need owner sign-off |
| D6 | **Always use Context7 for library docs; use Cloudflare MCP for deploy state; deploy target is Cloudflare Workers** | Owner direction; stack is newer than model training |
| D7 | **Use `shadcn-taste` as the design skill** ("Taste Skills Global" mapped to the only installed taste skill) | It is the one installed; revisit if the owner meant another |
| D8 | **Build step by step with approval gates** (`EXECUTION_PLAN.md`), guided by `QUALITY_BAR.md` against AI slop | Owner wants quality over speed |
| D9 | **Canonical address = the Google Maps address** (No.1100, Kedonganan, Kec. Kuta); "Jimbaran Bay" stays as marketing area name | NAP consistency for local SEO |
| D10 | **Prices always shown with "+17% tax & service"**, from one data file | Honest pricing; one source of truth |
| D11 | **Hours: daily 10:00 to 23:00** | Owner statement |
| D12 | **Menu data is not published until the client verifies it**; two menu systems exist (flyers vs printed) | Prices differ; current one unknown |
| D13 | **Main market = domestic Indonesian tour groups, especially from Java; international is a secondary extra** (owner, later in the same session) | Business is in Bali; groups plan from afar and book by WhatsApp |
| D14 | **Recommend Bahasa Indonesia as the default language**, English full second version (pending owner confirmation; supersedes the earlier "English default" draft) | Main market searches and decides in Indonesian |
| D15 | **Work in tiers from low effort / high impact** (`PRIORITIES.md`); owner-side basics first (group facts, WhatsApp Business, GBP website, reply time, assets) | Biggest early losses are unclear terms and slow replies, not design |
| D16 | **Payments accepted (owner image): QRIS, BNI, BRI, JCB, Visa, Mastercard** | Owner confirmation |
| D17 | Logo received (raster); needs vector and a reversed version; descriptor "Seafood Restaurant & Bar" | Dark header needs a light logo version |

| D18 | **No blog and no Sanity/CMS for now** (maybe later). Website only, static, content in typed data files | Owner scope decision; keeps v1 simple and fast |
| D19 | **Website is delivered as a bonus; improvement list is unlimited and Weida decides what to do** (`IMPROVEMENT_MENU.md`). The contract may limit Google keyword work; everything beyond it is tagged bonus | Owner direction |

| D20 | **Use Unsplash free API images as temporary placeholders** (menu and package cards, gallery) while real photos are gathered; flagged `placeholder: true`, replaced before launch | Weida wants to build and review the design now; real photos will take time |
| D21 | A **third menu source** appeared (teal "Set Menu's" flyers 200k to 450k). Menus conflict; the owner must pick the current one. Build uses `verified: false` entries | Prevent publishing wrong prices |

| D22 | **Reviews are used as voice of customer**: copy and proof come from guests' real words (sunset, friendly staff, fresh food, good for gatherings); never invented | Analysis of about 40 Google reviews |
| D23 | **Guides and drivers are an existing repeat channel**; the agent page moves up in priority | Reviews show guides bringing guests several times a month |
| D24 | **Do not use affiliated reviews as proof**; flag the builder-named review for a decision | Google review policy and honesty |

| D25 | **Language adapts to the visitor's device language** (ID/EN) with a manual switch, instead of one fixed default. Fallback Indonesian [confirm] | Weida decision; serves domestic and foreign guests from one site |
| D26 | **"Taste Skills Global" = the globally installed taste skill set** found in `~/.agents/skills`: `shadcn-taste` (primary, because the shadcn theme is locked), `design-taste-frontend`, `high-end-visual-design`, `cro-copywriting`, `full-output-enforcement`, with `minimalist-ui`, `gpt-taste`, `image-to-code`, `brandkit`, `redesign-existing-projects` used only if they do not break the locked theme or performance. Supersedes D7 | Weida confirmed the name; skills located on disk |
| D27 | **Claude may control Weida's Chrome** for research (Maps, TripAdvisor) and later testing; never for purchases, DNS or account changes without asking | Weida permission |
| D28 | **`dewatacafe.com` will be bought later by Weida.** Until then the site is built and previewed on a Cloudflare preview URL. **The old domain and its WordPress site are still controlled by the old developer**, so no redirect or edit is possible yet | Weida statement |
| D29 | **Reviews research shows trust is the main risk** (hygiene, food, driver-steered guests); owner fixes and honest copy come before traffic pushes | Reading ~10 low-star Google reviews |

| D30 | **`CLAUDE.md` rewritten as the single entry point for build sessions** (current state, reading order, hard rules, tooling, session protocol) and **`CONTENT_MANIFEST.md` added** (what to show on each page, ⛔ do-not-display list) | So any AI session knows the context and what to put on the website |
| D31 | **`.gitignore` extended** (env and secrets, Cloudflare/Wrangler caches, scratch and raw asset folders, Claude local settings, OS and editor files). `docs/` and `CLAUDE.md` stay tracked. Weida will create the repository later | Safe first push and deploy |

| D32 | **Embed 5 YouTube Shorts from the client's channel (@dewatacafe67) with a click-to-load facade** (no iframes until click). Videos #2 (fire dance), #3 ("harga spesial") and #5 (third-party personality) need review before production | Weida supplied the links; protects speed, privacy and accuracy |

| D33 | **Canonical contact block fixed:** WhatsApp/phone 0819-9911-7551 (+62 819 9911 7551) and the Google Maps address, used on the website later; formats and links in `business-facts.md` §0 | Weida confirmed from the Google listing |

| D34 | **Instagram added:** `@newdewatacafe_` (https://www.instagram.com/newdewatacafe_/); social links now YouTube and Instagram | Weida supplied the link |

| D35 | **TikTok added:** `@newdewatacafe` (https://www.tiktok.com/@newdewatacafe); social links now YouTube, Instagram, TikTok | Weida supplied the link |

| D36 | **Facebook added:** https://www.facebook.com/newdewatacafebali; social links now YouTube, Instagram, TikTok, Facebook. Only TripAdvisor is missing | Weida supplied the link |

| D37 | **85 images copied, renamed and sorted** (39 usable in `src/assets/`, 46 in git-ignored `raw-assets/`); originals in Downloads left untouched; Unsplash demoted to fallback. Rights, guest consent, hero resolution and dated photos flagged | Weida supplied the images |

| D38 | **WhatsApp only, no email.** The owner rarely checks email, so the site has no email address, `mailto:`, email forms or newsletter; alerts go to Weida and reports to the owner by WhatsApp | Owner behaviour; email leads would be lost or ignored |

| D39 | **Step 1 started:** three phone mocks (A editorial white, B dark night, C menu card) in `docs/design-options/`; recommendation A + C's menu rows; gate = Weida's pick | `docs/DESIGN.md` |

| D40 | **Execution started.** Direction = Apple-minimal (A base), very little text. Built: Astro i18n (`/` ID default, `/en/`), `src/data/{site,menu,gallery,i18n}.ts`, Header, Footer, StickyBar, Home (hero, black arrival band, 4 package cards, photo mosaic, group line, final CTA). All prices IDR via `formatIdr`. typecheck, lint, build pass | Weida: start execution, less text, only black and white, all prices in rupiah |

| D41 | **All pages built (ID + EN):** Home, Packages, Group, Reserve (WhatsApp form), Gallery (masonry, filters, lightbox), Reviews, About, Map (embed shown directly), Privacy (draft), 404. Navbar is **solid** (opaque, no blur) with the client logo and menu; full footer with icons, socials, payments, language switch | Weida: complete all pages, solid navbar, footer, icons, logo |
| D42 | **Reviews approved for publishing** by Weida (2026-12-05): `reviews.ts` permission=true. Quotes stay verbatim with source and translation; the 4.1 / 68 rating is shown | Weida: "review sudah boleh di publish" |
| D43 | **Copy rewritten Hormozi-style (outcome selling), honest:** sunset at your table, one-message booking, visible +17%, specific CTAs ("Pesan meja sunset saya"). No guarantees, scarcity or unconfirmed group facts | Weida request; `COPYWRITING.md` rules |
| D44 | **Source line in every WhatsApp message** so the owner knows it came from the website ("Dikirim dari website New Dewata Cafe"; form adds "Sumber: ... halaman Reservasi") | Weida request; visible, no hidden tracking |

| D45 | **Copy rule: max 2 lines** per heading or paragraph (quotes excepted), measured at 375px on all 16 pages. **No visible [Draft] labels** on the site; unverified status stays in data (`verified:false`) and in the docs | Weida: "max 2 lines", "jangan isi draft gini" |

**Findings that shape the work**
- Old site hides all prices in images, has no `Restaurant` schema, empty Organization name, a name-search map embed, typos in reviews.
- Google rating is **4.1 from 68 reviews**; price "Rp 250.000+" is crowd-reported and conflicts with flyer prices (Rp 125k per person upward).
- Logo received as a small raster; needs vector and a reversed version for a dark header.
- Several Google attributes look unlikely (hearing loop, multi-storey car park, dogs inside, lunch and brunch); not to be published unconfirmed.
- **Google low-star reviews** (read directly in Chrome): about 10 recent 1-star reviews, half mention a driver or guide who brought them; complaints on hygiene, water, calamari, bathroom, service and price; owner replies are generic. See `reference/google-reviews-analysis.md` §11.
- Menu transcription came from skewed, low-light photos; some items were re-confirmed by owner-pasted text (spaghetti, fried rice, noodle, meat, rice, a la carte seafood list).

**Lessons / how we work now**
- Collect facts into `reference/` first, then write specs, then build. Never put facts in components.
- Re-verify anything read from a photo.
- One step, one gate.

**Open at end of session:** see PRD §12 (open questions 1 to 22).

---

## Template for new entries

```
## YYYY-MM-DD. Short title
**Done:** ...
**Decisions:** D# ... (why)
**Problems / surprises:** ...
**What to improve next:** ... (also add to BACKLOG.md)
**Open questions:** ...
```

## 2026-12-05 (navbar, language, theme, contact)
- D46: Navbar reduced to 4 links + "Info" dropdown (About, Map & directions, Call, Privacy) with icon and one-line description; dropdowns have spacing, Esc and outside-click close, aria-expanded.
- D47: Language switcher is a dropdown with inline SVG flags (ID, EN); flags also in mobile menu and footer.
- D48: Theme switcher (Light, Dark, System) via `.dark` class, no-flash inline script, saved in localStorage (Tailwind dark-mode docs via Context7). Buttons on photos use the always-white `photo` variant.
- D49: New `/contact` and `/en/contact` page (WhatsApp first, call, hours, address) behind the Telepon menu item.
- D50: Packages page has a Cards / List view switch, remembered on the device.
- D51: Mobile pass: all touch targets >= 44px, no horizontal overflow at 375px.
- D52: Packages page: search by name, price filter chips, sort (recommended, lowest, highest), "Saved" shortlist (heart on each card and row, kept in localStorage), floating shortlist bar that sends all saved packages in one WhatsApp message (with the website source line). All client-side, no data stored or sent elsewhere. Live seafood band kept below.
- D53: SEO research with free tools (autocomplete, SERP, Trends, Keyword Planner) saved in `docs/SEO_RESEARCH.md`. Technical SEO base added: canonical, OG/Twitter, Restaurant JSON-LD, robots.txt (noindex until `PUBLIC_INDEXABLE=true`), sitemap with hreflang, llms.txt. `site` comes from `SITE_URL` env.
- D54: Titles and descriptions rewritten from keyword data; new `/faq` and `/agent` pages, group quick-facts and group FAQ with FAQPage JSON-LD; per-page OG images, Instagram share kit, apple-touch-icon.
- D55: Exhaustive keyword research (autocomplete 1.6k ID and 0.9k EN suggestions, Keyword Planner ranges, Trends, SERP, Maps competitors) documented in `docs/SEO_RESEARCH.md`, `docs/SEO_STATUS.md`, `docs/seo-research/`. Google Ads postponed by Weida.
- D56: Built `/romantic` (candle light dinner) and `/events` pages, ID and EN, from the keyword research (clusters with 39 ID and 53 EN autocomplete variants; gala, welcome dinner). Facts only, no guests per set, no capacity claims. OG images and Instagram kit extended. Remaining SEO items stay in `docs/SEO_STATUS.md`.
- D57: `MomentLinks` pills (Candle light, Events) on Home, Packages and Group, no new sections or copy; internal links for the two occasion pages.
- D58: Analytics foundation: `src/scripts/track.ts` (generate_lead, call, directions, video, language, social, AI-assistant entry source), GTM loader gated by `PUBLIC_GTM_ID`, Consent Mode v2 defaults, privacy text, `.env.example`, `docs/ANALYTICS.md`. No accounts created yet; no personal data sent.
- D59: Applied the remaining keyword-research items: site and home descriptions (resto seafood Jimbaran Bay, makan malam di pantai Jimbaran), packages description (paket seafood Jimbaran), About body, keyword-bearing image alt texts (truthful), Restaurant JSON-LD `menu` and `areaServed` (checked in Google Search Central docs via Context7). Not done: per-person price keywords (prices unverified).
- D60: Repo pushed to GitHub `main`; Worker `newdewatacafe` created with Workers Builds (auto-deploy on push), live at the workers.dev preview, still noindex. `SITE_URL` build variable set. See `docs/DEPLOY.md`.
- D61: Domain `dewatacafe.com` (Hostinger) added as a Cloudflare zone and attached to the Worker; waiting for the nameserver change. `SITE_URL` stays on workers.dev until the zone is active.
- D62: `dewatacafe.com` zone active, custom domains attached, www to apex redirect, `SITE_URL` switched to the real domain. Site still noindex.
- D63: Home mobile pass: Home CTA buttons full-width on phones (`CtaButton full`), sticky action bar hidden while the hero is in view (hero has its own WhatsApp button) and shown after scrolling, hero copy vertically centred. Reviews now show in the visitor's language (`localizeReview`), with the guest's original words kept as a second line.
- D64: Mobile menu: the list scrolls while the main WhatsApp action is pinned at the bottom (full width, safe-area aware); denser rows with touch feedback; the page sticky bar and the packages shortlist bar are hidden while the menu is open (they used to cover it). Measured at 375x667 and 320x568.
- D65: All CTA buttons are full-width on phones with the arrow pinned right (`CtaButton full`, long labels may wrap); Candle light / Events pills stack full-width; contact phone numbers use a fluid size and stay on one line. Measured at 320, 375 and 414 px on Packages, Group, Gallery, Reviews, FAQ, About, Map, Contact, Agent, Romantic, Events, 404.
- D66: `/review-qr/` internal page (noindex, out of the sitemap, unlinked): Google review QR generated at build with `qrcode`, downloadable as PNG 1024 px and SVG. `site.reviewUrl` is [TBD]; until set, the QR opens the Maps listing (reprint after it changes). `BreadcrumbList` JSON-LD added for all inner pages (ID and EN). Empty `alt` checked: only decorative images.
- D67: New `/menu/` page (ID and EN): sticky category chips, set prices read from `menu.ts`, a la carte categories (fries, soup and stir-fry, rice/noodles/pasta, meat, vegetarian) from menu-and-pricing.md §20.2-20.3. All `verified:false`, hidden when `PUBLIC_SHOW_DRAFT=false`. Linked from the Info menu and the footer. `/review-qr/` now has two QR codes (Google review, online menu with UTM `qr/table/menu`). Still missing from the source: seafood by weight, drinks, desserts, kids menu.
- D68: `/menu/` gets search, category chips (filter, `#category` deep links), price band, vegetarian-only and sort (menu order, price low/high, name). Two-column layout on desktop, one column on phones. Client-side only. Tested at 375 px: no overflow, no tap target under 43 px.
- D69: Native `<select>` replaced by shadcn `Select` (Radix) on /menu, /packages and the booking form. `FilterSelect.tsx` keeps a hidden input with the same id so the vanilla filter scripts still read `.value` and listen for `change` (delegated on the page root, because the island mounts after the script). Desktop Info dropdown rebuilt as a compact centred two-zone panel (2x3 links + hours/booking card) instead of one tall list.
- D70: `/menu/` hero rebuilt: full-bleed seafood photo, title, three counts read from the data (sets, dishes, vegetarian) and a jump button. `/faq/` desktop: two columns, sticky help card (hours + WhatsApp) on the left, answers on the right; on phones the card follows the list.
- D71: `/privacy/` rewritten as a structured policy (ID and EN): summary, who we are, data received, purposes and basis, cookies and on-device storage, third parties (WhatsApp, Google Analytics/GTM, Google Maps, YouTube, Cloudflare), retention, rights (UU PDP 27/2022), children, security, changes, last-updated date. Desktop has a sticky table of contents. Everything matches what the site really does (no server-side form storage, consent defaults from `main.astro`). [TBD]: legal entity name, analytics retention setting. Needs owner and legal review before launch.
- D72: `llms.txt` rewritten per llmstxt.org (key facts, all 14 pages in ID and EN, notes for assistants, no unconfirmed claims). `Menu`/`MenuSection`/`MenuItem`/`Offer` JSON-LD on /menu (42 items) and /packages (6 sets), prices in IDR with `valueAddedTaxIncluded:false` and a 17% note; vegetarian items carry `suitableForDiet`. Visible price FAQ (3 questions from `faqAll`) on both pages with matching `FAQPage` JSON-LD. Restaurant `hasMenu` points at /menu. Markup follows `visibleSets`/`visibleMenuCategories`, so draft prices leave the JSON-LD with PUBLIC_SHOW_DRAFT=false.

## 2026-12-07. Package photos and text-free hero photos

**Done**
- Cut one photo per set (10) from the owner's package posters into `src/assets/packages/`; `setImages` in `gallery.ts` maps them to set ids. Used on the Packages cards (photo now on top) and the three Home group cards.
- Cropped the printed text off 8 hero photos (overwritten in place; originals are in git history). Removed the umbrella "ENJOY." and "Dari dapur" photos from the Home slideshow. *Why:* text in a photo clashed with the headline.

**Follow-ups**
- Ask the owner for the original package photos: the Set Favorit crops are only about 380 px and look soft.
- `hero-table-spread-grilled-dishes.jpg` has a sparkle mark bottom right that looks like an AI-tool watermark: confirm the photo's origin before launch.
- The Gallery page still shows the umbrella and "Dari dapur" photos with their text.
- Packages page at 375 px: the price and sort selects are squeezed to empty circles.

## 2026-12-07. Home story photos and FAQ

- Home "arrive before 17:30" section: new photos (couple by the sea, lobster, table 23). Confirm consent for the people in the first one.
- FAQ: Packages and Menu now show 5 questions each; Packages FAQ uses a two-column desktop layout. Not yet checked on screen.

## 2026-12-07. New logo, 7 new videos, Group and About updates

- Logo from the owner's new file: transparent light and dark versions (dark: white text and hut). Header, footer, tab icon.
- Gallery: 7 more clips (compressed, sound removed). Held back: the celebrity visit clip and the birthday setup with a guest's name in petals, until consent is confirmed.
- New lead photo on Group and About (identifiable guests: confirm consent). About fact cards rearranged.

**Follow-up:** header controls overflow at 768 px.

## 2026-12-07. Packages page on phones

- Filters are an even grid on phones and tablets; list view rows no longer overflow. Checked at 320 to 1280 px. Not committed.

## 2026-12-07. New share images

- Redesigned `public/og/` (26) and `share-kit/` with the new logo and sharper photos (`scripts/make-og.py`). OG links carry `?v=2` so previews refresh. Not committed.

## 2026-12-22. Google Ads landing page; GoFood hidden in the Home hero

- New `/dinner-jimbaran/` and `/en/dinner-jimbaran/`: noindex, not in the sitemap, no site navigation, one action (WhatsApp). Data: `src/data/ads-landing.ts`.
- Home hero GoFood button hidden (`site.gofood.showInHero`). It stays on Menu, Contact, Links and in the footer.
- `gclid`/`gbraid`/`wbraid` now counts as `ads:google` instead of organic Google.
- Still needed before spending: Google Ads ID and conversion label (`docs/ANALYTICS.md` §7). Pushed to `main` 2026-12-23.

## 2026-12-23. Google Ads conversion tracking on; landing page rebuilt

- Conversion action `WhatsApp chat - website` (Contact, count one) in Ads account 512-138-3752; `PUBLIC_GOOGLE_ADS_ID` and `PUBLIC_GOOGLE_ADS_LEAD_LABEL` set in Workers Builds and deployed. The consent bar now shows. Not yet verified with a real conversion.
- Landing page: booking block (set, guests, date, estimated total incl. 17%) that writes the WhatsApp message. Built and checked locally, not pushed.

## 2026-12-23. Consent order fix and lead tracking test (not pushed)

- Returning visitors who had pressed Allow: the consent update is now queued before `gtm.js` (`src/layouts/main.astro`), so the first tags of a page no longer run as denied.
- Click test on all 164 built pages: 1,138 WhatsApp links and 69 WeChat buttons each pushed exactly one `generate_lead`.
- Clean headless Chrome: one click = one GA4 `generate_lead` and one Ads conversion, `gcs=G111` after Allow. GA4 Realtime showed the 3 test leads (localhost test traffic, 2026-12-23).
- Google Ads (approved by Weida): `WhatsApp chat - website` set to Secondary, so `generate_lead` (GA4) is the only primary lead action for a WhatsApp click.
- `Contact Us` (page load of /contact) was Primary; now Secondary (see below).

- New `/mitra/` (Indonesian only): partner page for Java travel agents and bus operators, one WhatsApp action, no commission claims. Not pushed.
- Deposit tracking: ad click ID added to the WhatsApp message after consent (tested in headless Chrome). Google Ads (approved by Weida): upload conversion `DP masuk` created as Secondary (customer data policy box ticked), `Contact Us` set to Secondary.
- Google Ads (approved by Weida): ad group `Nama Restoran` enabled; six Java provinces added to the Search campaign with +20% location bid adjustment (Indonesia stays targeted). Owner data: main market is domestic, especially from Java. Campaign still paused.
- Every WhatsApp message now ends with `Sumber:` (paid vs unpaid); tested in headless Chrome for direct, Google, Maps, Instagram, ChatGPT, Google ad and Meta ad. Lead sheet got a `Sumber` column.
- New `docs/GOOGLE_ADS.md` (campaign, keywords, research, rules) and `docs/ads/weekly-log.csv`. Account (approved by Weida): +3 keywords, +12 negatives, +6 sitelinks, +5 callouts.
- `/agent/` (ID) now links to `/mitra/`.
- `/group/` hero image: 480/1080 px sizes and high fetch priority (ads landing page; mobile LCP was 3.7 s in a throttled headless test).
- Videos load their poster only near the screen (`AutoVideo.astro`); on `/group/` five posters competed with the first photo.
- No fade-in on the page title and the `/group/` top photo: they stayed invisible until the script ran (PageSpeed mobile LCP 3.2 s).

- 2026-12-24: documented budget advice, improvement order, paid vs organic reading and first-day ad numbers (docs only).
- 2026-12-25: cookie banner names only the ad platforms that are switched on (today: Google), approved by Weida. Decline button unchanged.
