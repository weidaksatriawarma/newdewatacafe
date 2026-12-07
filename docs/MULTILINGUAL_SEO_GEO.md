# Multilingual SEO and GEO: what is built and how it brings leads (updated 2026-12-08)

Goal: more qualified WhatsApp leads, more closings, more profit. Keyword data: `seo-research/keyword-planner-2026-12-07.md` and `-12-08.md`. Related: `BRAND_SEARCH.md`, `LEAD_PLAN.md`, `ANALYTICS.md`, `PRIVACY_PDP.md`. Earlier research: `SEO_RESEARCH.md`.

## 1. Honest starting point
- **Indexing was switched on 2026-12-07** (Weida's decision): `PUBLIC_INDEXABLE=true` in Cloudflare Workers Builds. Indexable is not the same as indexed; Google may take days or weeks. 404 and QR pages stay `noindex`; the privacy page is indexable since 2026-12-08.
- No ranking, traffic or lead increase is promised. Search Console and the WhatsApp lead count will show what works.

## 2. Languages

| Language | URL | `hreflang` | WhatsApp message sent in |
|---|---|---|---|
| Bahasa Indonesia (x-default) | `/` | `id` | Indonesian |
| English | `/en/` | `en` | English |
| Simplified Chinese | `/zh/` | `zh-Hans` | English + "Guest language" line |
| Russian | `/ru/` | `ru` | English + "Guest language" line |
| Korean | `/ko/` | `ko` | English + "Guest language" line |
| French | `/fr/` | `fr` | English + "Guest language" line |
| Japanese | `/ja/` | `ja` | English + "Guest language" line |
| Hindi | `/hi/` | `hi` | English + "Guest language" line |

**What the 2026-12-08 research says to expect:** French and Japanese searchers type "Jimbaran" in their own language, with modest volume. **Hindi script showed no search volume**; Indian visitors search in English ("jimbaran beach", "bali candle light dinner"), so `/en/romantic/` is the page that serves them and `/hi/` is a courtesy.

**Code map:** UI text for zh, ru, ko, fr, ja, hi in `src/data/locales/*.ts` (id and en in `src/data/i18n.ts`). Menu, facility and photo text is looked up by its English string through `src/data/tr.ts`; a missing translation prints `[i18n] missing` during the build. Routes: `src/pages/[lang]/[...page].astro`.

**When you change English text:** change the matching key in all six locale files, then check the build log.

**Not done yet**
- The Chinese, Russian, Korean, French, Japanese and Hindi text was written by Claude. **A native speaker should proofread each before launch**, especially deposit, cancellation, parking, capacity, halal and the privacy policy.
- Share images for zh, ru, ko are their own since 2026-12-08 (`python scripts/make-og.py zh ru ko fr ja`). Hindi uses the English images (Pillow on this computer cannot shape Devanagari).
- Language suggestion from the device language since 2026-12-08 (`LanguageHint.astro`): a dismissible bar, never a redirect; the manual choice is remembered.

## 3. SEO and GEO built in

| Item | Where |
|---|---|
| Keyword-matched title and description per page and language | `seo` in each language |
| Area name in the first line of the home page | `hero.sub` |
| `hreflang` for all 8 languages plus `x-default`, sitemap alternates | layout, `astro.config.mjs` |
| `Restaurant` JSON-LD: address, hours, geo, per-person price range, reservations, capacity, facilities, payment | `src/layouts/main.astro` |
| `Menu` and `FAQPage` JSON-LD in each language | `src/lib/seo.ts` |
| One-sentence "who and where" answer an assistant can quote | FAQ "Where are you?" |
| "How much is a seafood dinner in Jimbaran?" with prices computed from `menu.ts` | FAQ page |
| `llms.txt` with confirmed facilities, booking terms, price range, all language pages | `src/pages/llms.txt.ts` |
| `WebSite` JSON-LD and `logo` for the brand name in results (2026-12-08) | `src/layouts/main.astro` |
| AI crawlers allowed: 21 crawler identities returned 200 for `/` and `/llms.txt` on 2026-12-08; Cloudflare AI-bot blocking and managed robots.txt are off. Re-check after any Cloudflare security change | `public` robots, Cloudflare |
| Source tracking including AI assistants; page language on every event | `src/scripts/track.ts` |

## 4. Where each market really searches
General market knowledge, **not measured in this research**. Check before spending money.

| Market | Reach beyond Google | Contact risk |
|---|---|---|
| Mainland China | Google is blocked. Guests plan on Xiaohongshu, Dianping, Ctrip/Trip.com, Baidu | **WhatsApp is blocked in mainland China.** Guests may only reach it with roaming or a VPN. Consider a WeChat ID (owner decision) |
| Taiwan, Hong Kong, Singapore, Malaysia | Google works. Many read Traditional Chinese (not built) | LINE or WhatsApp |
| Russia | Yandex Search and Yandex Maps | WhatsApp has been restricted inside Russia; Telegram is common. Verify |
| Korea | Naver Search, Naver Map, Naver Blog | KakaoTalk is the usual app; WhatsApp less so |

So the `/zh/`, `/ru/`, `/ko/` pages mainly help visitors **already in Bali** and those using Google.

## 5. Actions that bring leads, in order
1. Add the site to **Google Search Console** and Bing Webmaster Tools and submit `https://dewatacafe.com/sitemap-index.xml`. (Weida)
2. **Google Business Profile:** WhatsApp link, hours, photos, menu prices, services. It drives Maps, where most guests decide. (Owner)
3. **Reviews:** ask happy guests for a Google review; answer every review specifically. 4.1 from 68 is the biggest gap against nearby competitors. (Owner)
4. **Reply readiness:** staff reply in **English and Indonesian only** (confirmed 2026-12-07; the zh, ru and ko booking and contact pages say so). Save one English WhatsApp reply with prices and deposit terms, and agree how fast to answer. (Owner)
5. **Agents and guides** for Chinese, Korean and Russian tour groups: send the `/zh/agent/`, `/ko/agent/`, `/ru/agent/` links. (Owner)
6. **Local platforms:** one at a time, starting with the nationality the staff sees most: Naver Map, Yandex Maps, Xiaohongshu or Dianping. (Owner decides)
7. **Measure weekly:** WhatsApp leads by "Guest language" line and `page_locale`, then closings and revenue per language. Drop effort where nothing comes.

## 6. AI search: what still moves it
AI assistants answer from pages they can crawl and from what others say about the business. Crawling is open; the rest is outside the code:
1. Get indexed in Google and Bing (assistants that search the web start there).
2. The same name, address, phone and website on Google Business Profile, Tripadvisor, Grab, Traveloka and social profiles.
3. More recent, specific, honest reviews.
4. Once a month ask ChatGPT, Gemini, Claude and Perplexity "seafood dinner for a group on Jimbaran beach" and note whether the cafe appears and what is wrong. Nobody can promise a mention.

## 7. Needs from client
- Which nationalities actually visit, and roughly how many.
- WeChat, KakaoTalk or Telegram accounts, if any.
- A native proofreader per language.
