# Bing and AI search (ChatGPT, Copilot, Gemini, Claude)

Updated **2026-12-08**. Nobody can guarantee that an AI assistant recommends a business. This file records what makes the site findable and what is still missing.

## What is true, and the source

| Claim | Source |
|---|---|
| To appear in ChatGPT search answers, allow `OAI-SearchBot` (ours is allowed and gets 200) | https://developers.openai.com/api/docs/bots |
| ChatGPT search sometimes uses partner search providers; OpenAI links Microsoft's privacy statement there | https://help.openai.com/en/articles/9237897-chatgpt-search |
| Bing Webmaster Tools "AI Performance" counts citations in Microsoft Copilot and partners | Seen in the report itself |
| IndexNow tells participating search engines that pages changed | https://www.indexnow.org/documentation |

How Gemini and Claude pick restaurants was not checked.

## Set up on 2026-12-08

Bing account: the one signed in on Microsoft Edge (`warmaenergy8@gmail.com`), property `https://dewatacafe.com/`. The same account holds other projects' sites: pick `dewatacafe.com` first.

| Tool | State on 2026-12-08 |
|---|---|
| Ownership | Verified with the `msvalidate.01` tag in `src/layouts/main.astro` (do not remove) |
| Sitemap | `sitemap-index.xml` submitted, "Processing" |
| URL Inspection | Live test: "URL can be indexed by Bing". Old index record showed a DNS failure. Indexing requested for `/` |
| IndexNow | Key file in `public/`, `scripts/indexnow.mjs`; 128 URLs accepted (HTTP 200) |
| Cloudflare Crawler Hints | On (zone dewatacafe.com, Caching, Configuration). Supplemental Terms accepted with Weida's yes |
| Site Scan | "dewatacafe 2026-12-08", 10 pages (the free quota shown), queued. Email updates off |
| AI Performance | 0 citations (starting point) |
| Keyword Research | "jimbaran seafood": no volume data. Top results: Tripadvisor, seafoodjimbaran.com, listicles (baliholidaysecrets, finnsbeachclub, nibble.id), other cafes |
| Backlinks, Recommendations | No data yet |
| Microsoft Clarity | Not added (Weida: not now) |
| Bing Places | Not done: needs the owner's decision |

## After every deploy that changes content
`node scripts/indexnow.mjs`

## Phone speed (PageSpeed Insights, mobile, `/`, 2026-12-08, before the fixes below)
Performance 99 · Accessibility 93 · Best Practices 100 · SEO 100. FCP 1.1 s, LCP 2.0 s, TBT 70 ms, CLS 0.
Then fixed: faint text in the home menu panel, narrow photo dots, payment logos without width.

A later mobile run by Weida scored 75 (FCP 3.4 s, LCP 4.7 s), so the load was cut (commit `580f2b1`): slideshow photos load just before they show, 828 px photo size, CSS inlined, Google Tag Manager starts after page load or first touch.

| After (2026-12-08) | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` mobile, 3 runs | 99, 99, 99 | 100 | 100 | 100 |
| `/packages/` mobile | 98 | 100 | 100 | 100 |
| `/menu/` mobile / desktop | 96 / 100 | 100 | 100 | 100 |

Keep it that way: no extra photos on first load, no new third-party scripts before page load.

## Next, in order of likely effect
1. **Bing Places** listing with the same name, address, phone, hours and website (owner).
2. **Get listed where the answers come from:** claim Tripadvisor; ask the listicle sites above to include the cafe (owner).
3. **Fresh Google reviews** and replies (owner).
4. Link to dewatacafe.com from every listing and social bio.
5. Check Bing every week for two weeks: Site Scan, sitemap status, indexed pages, AI Performance.
6. Monthly: ask ChatGPT, Copilot, Gemini and Claude "group seafood dinner in Jimbaran" and "makan malam rombongan di Jimbaran"; note who is named and which sources they cite.
