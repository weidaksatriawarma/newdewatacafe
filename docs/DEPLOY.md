# DEPLOY: Cloudflare Workers (auto-deploy on push to `main`)

Status 2026-12-05: **live** at https://dewatacafe.com (Cloudflare zone active, Worker custom domains `dewatacafe.com` and `www.dewatacafe.com`, `www` 301-redirects to the apex). Registered at Hostinger; DNS and nameservers on Cloudflare. The workers.dev address still answers. Still `noindex`, `robots.txt` blocks all until launch.

## How it works
- GitHub repo `weidaksatriawarma/newdewatacafe`, branch `main` is connected to the Worker `newdewatacafe` through **Workers Builds** (Cloudflare dashboard, Workers & Pages).
- Every push to `main` runs `npm run build`, then `npx wrangler deploy` (static assets from `./dist`, see `wrangler.jsonc`). Other branches build previews with `npx wrangler preview`.
- Node comes from the build image (24). Wrangler version comes from `package.json`.

## Build variables (Cloudflare, Workers & Pages, newdewatacafe, Settings, Build)
| Variable | Value now | Purpose |
|---|---|---|
| `SITE_URL` | `https://dewatacafe.com` | canonical, hreflang, sitemap, OG URLs. |
| `PUBLIC_INDEXABLE` | not set | Set to `true` **only at launch** so search engines may index. |
| `PUBLIC_GTM_ID` | not set | Set to `GTM-XXXXXXX` after GTM exists (`docs/ANALYTICS.md`). |

After changing a variable, push any commit (or retry the build) so the site is rebuilt.

## Launch checklist (later)
1. Buy and connect the domain (Workers & Pages, Settings, Domains and routes).
2. Set `SITE_URL` to the domain, `PUBLIC_INDEXABLE=true`, `PUBLIC_GTM_ID`.
3. Remove Unsplash placeholders and resolve the open facts in `docs/READINESS.md`.
4. Search Console: add the domain property and submit `/sitemap-index.xml`.

## Troubleshooting
- Build logs: dashboard, Deployments, or API `GET /accounts/{id}/builds/builds/{uuid}/logs`.
- A typo in a variable name silently makes it useless: check the name in the build settings.

## Domain connection status (2026-12-05)
- [x] Zone `dewatacafe.com` active on Cloudflare (id `7a6224ae5ab89d2e781bf517d22b0fcc`), nameservers `blakely.ns.cloudflare.com` and `henrik.ns.cloudflare.com`.
- [x] Worker custom domains: `dewatacafe.com`, `www.dewatacafe.com` (proxied DNS created automatically).
- [x] Redirect rule: `www` to apex, 301, path and query kept.
- [x] Build variable `SITE_URL=https://dewatacafe.com`.
- [ ] `PUBLIC_INDEXABLE=true` only at launch.
- [ ] Search Console domain property (DNS TXT can be added in Cloudflare DNS).

## Indexing (2026-12-07)
Build variable `PUBLIC_INDEXABLE=true` on the `main` trigger makes the site crawlable. To hide it again, delete the variable and redeploy.

## After a deploy that changes content
Run `node scripts/indexnow.mjs` once the new version is live (see `BING_AI_SEARCH.md`).
