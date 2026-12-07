# Brand search: rank 1 for "New Dewata Cafe"

Goal (Weida, 2026-12-08): searching the brand name shows **dewatacafe.com** first. Position cannot be guaranteed; the steps below are what Google uses.

## Baseline, checked 2026-12-08 (google.com, gl=id, query "new dewata cafe", personalisation off)

| What | Result |
|---|---|
| Map pack | "New Dewata Cafe", 4.2 from 70 reviews (the site still shows the 4.1 / 68 snapshot of 2026-12-05) |
| Organic 1 | `thenewdewatacafe.com` (old site, previous developer; same WhatsApp number) |
| Organic 2 to 7 | Tripadvisor, Instagram, GrabFood, Masaya Trip, Expedia, Traveloka |
| `dewatacafe.com` | **Not indexed**: `site:dewatacafe.com` returns nothing |
| Google Maps profile | **No website link** |

## Done in code

- [x] Indexing on, sitemap, canonical, brand name in the home title.
- [x] `Restaurant` schema with `alternateName`, `logo`, `sameAs` (social profiles).
- [x] `WebSite` schema on the root page (site name in results). Live after the next deploy.

## Needs the owner or Weida, in this order

1. [~] (applied, not showing yet, 2026-12-08) **Google Business Profile > Website = `https://dewatacafe.com`.** Highest impact, five minutes.
2. [x] (2026-12-08: property already verified; sitemap Success; indexing requested for `/` and `/en/`) **Google Search Console:** add the Domain property (DNS TXT record in Cloudflare), submit `sitemap-index.xml`, then "Request indexing" for `/` and `/en/`.
3. [ ] Put `https://dewatacafe.com` in the bio of Instagram, TikTok, Facebook and the YouTube channel and video descriptions.
4. [ ] Update the website on Tripadvisor, GrabFood, Traveloka, Masaya Trip and Expedia listings (ask each partner).
5. [ ] **Old site:** ask the previous developer to redirect `thenewdewatacafe.com` to `dewatacafe.com` (301) or take it down. Do not copy its content or file complaints without checking who owns the domain.
6. [ ] Bing Webmaster Tools (import from Search Console). Bing also feeds some AI assistants' search.
7. [ ] Keep the name written the same everywhere: "New Dewata Cafe".

## How to measure

Once a week for 8 weeks: search "new dewata cafe" with `&pws=0`, note the position of dewatacafe.com, and read Search Console > Performance filtered on queries containing "dewata".

| Date | Position of dewatacafe.com | Note |
|---|---|---|
| 2026-12-08 | not indexed | baseline |
