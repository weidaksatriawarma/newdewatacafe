# SEO_STATUS: done and not done (2026-12-05)

Legend: DONE built and checked in the repo. TODO not started. OWNER needs the owner or Weida. BLOCKED waiting on a fact or decision. Details and data: `docs/SEO_RESEARCH.md`.

## DONE
- **2026-12-09:** group-type cards on `/group` link to WhatsApp with the type in the message; cross-links between Packages, Group, FAQ, Agent. `BreadcrumbList` and `Menu`/`MenuItem`/`Offer` schema were already built (layout and `src/lib/seo.ts`). Plain-language overview: `WHAT_IS_DONE.md`.
- **2026-12-07:** Simplified Chinese, Russian and Korean pages with keyword titles; Keyword Planner data in `seo-research/keyword-planner-2026-12-07.md`; GEO facts, price FAQ and `llms.txt` update. Plan and open items: `MULTILINGUAL_SEO_GEO.md`.
- Keyword research (Autocomplete ID and EN, Keyword Planner, Trends, SERP, Maps competitors), saved in `docs/seo-research/` and `docs/SEO_RESEARCH.md`.
- Per-page title and description, ID and EN, keyword-matched (`src/data/i18n.ts` `seo`).
- Canonical, hreflang (page and sitemap), Open Graph and Twitter tags, `og:image` per page and language, apple-touch-icon.
- `Restaurant` JSON-LD from `src/data/site.ts` (no email, no self-serving rating).
- `FAQPage` JSON-LD on `/faq` and `/group`.
- `robots.txt` (noindex until `PUBLIC_INDEXABLE=true`; AI crawlers allowed when live), `sitemap-index.xml`, `llms.txt`.
- New pages: `/faq`, `/agent` (ID and EN). Group page quick-facts block and group FAQ.
- Share kit for Instagram: `share-kit/` (story 1080x1920 and post 1080x1350 for Home, Packages, Group, ID and EN).
- Answers are at most two lines at 375 px and use confirmed facts only.
- **`/romantic` (candle light dinner) and `/events` (birthday, welcome, gala, office gathering, big family)**, ID and EN: quick facts, the Dewata Romantic Dinner package card read from `menu.ts`, steps, FAQ subset with FAQPage JSON-LD, WhatsApp messages with the website source line, OG images and Instagram kit, footer links, keyword titles.

## TODO (build, no blocker)
1. ~~Link `/romantic` and `/events` from more places~~ done: quiet pill links on Home (below the group block), Packages and Group, plus the footer.
2. Watch whether `/events` should split into separate pages (gala, birthday) only when Search Console shows demand and there is real content.
3. ~~Image `alt` check and internal links~~ done 2026-12-09 (alts were already specific).
3b. Getting-here block on `/map` (Google Maps drive times with traffic); "how pricing works" block on `/menu`; sunset times content.
4. ~~`BreadcrumbList` schema~~ done; `Organization` fields only if useful.
5. Performance and accessibility pass (Lighthouse, PageSpeed Insights) on the preview URL.
6. Rich Results Test and Schema Markup Validator on the preview URL.
7. Re-run keyword refresh (README checklist) before launch.

## OWNER / Weida (high impact, not code)
1. **Google Business Profile**: primary category, description with keywords, services, photos, WhatsApp and website links, hours, Q&A, posts. Biggest local-pack lever.
2. **Reviews**: ask satisfied guests on WhatsApp for Google reviews (4.1 with 68 reviews against 4.2 to 4.9 with hundreds to thousands). Reply to every review with specific, non-generic answers.
3. **Claim TripAdvisor** listing; add Instagram, TikTok and YouTube links (done in site data except TripAdvisor).
4. **Old domain plan (W10)**: recover thenewdewatacafe.com from the previous developer or agree a 301 redirect to the new domain; otherwise ranking for brand and group queries starts from zero.
5. **Buy `dewatacafe.com`**, then set `SITE_URL` and `PUBLIC_INDEXABLE=true` at deploy (never earlier).
6. Search Console (DNS verification) and Bing Webmaster Tools, Cloudflare Web Analytics, set up after launch with Weida's accounts (owner does not read email; alerts go to Weida).

## BLOCKED (needs owner facts, then build)
- **Verified per-person prices** and guests per set (price queries and AI answers quote per-person numbers). Menu is still `verified:false`.
- Group facts: capacity, bus parking, halal, alcohol, prayer room, deposit, cancellation, commission and guide perks (agent page stays generic until then).
- Photos with faces need guest consent; originals 2000 px+ and vector logo for sharper share images and favicon.
- Balinese dance schedule and fire dance confirmation.

## LATER (decided: after launch)
- Google Ads test (cheap clicks about IDR 2,000 to 6,000). Weida said ads come later; ask before any spend.
- Content from real questions in Search Console; occasion pages split out; agent outreach campaign; seasonal pushes (Dec, Apr to May, Jun to Aug).

## Measurement

Tracking code is done (WhatsApp taps, source detection incl. AI assistants, GTM and consent). Accounts and GTM tags are TODO. See `docs/ANALYTICS.md`.
