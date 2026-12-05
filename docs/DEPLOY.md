# DEPLOY: Cloudflare Workers (auto-deploy on push to `main`)

Status 2026-12-05: **live as a preview** at https://newdewatacafe.gungdeweida8.workers.dev (still `noindex`, `robots.txt` blocks all). Domain `dewatacafe.com` bought 2026-12-05 at Hostinger; Cloudflare zone created (pending) and `dewatacafe.com` + `www.dewatacafe.com` attached to the Worker. **Waiting for Weida to switch the nameservers at Hostinger to `blakely.ns.cloudflare.com` and `henrik.ns.cloudflare.com`.**

## How it works
- GitHub repo `weidaksatriawarma/newdewatacafe`, branch `main` is connected to the Worker `newdewatacafe` through **Workers Builds** (Cloudflare dashboard, Workers & Pages).
- Every push to `main` runs `npm run build`, then `npx wrangler deploy` (static assets from `./dist`, see `wrangler.jsonc`). Other branches build previews with `npx wrangler preview`.
- Node comes from the build image (24). Wrangler version comes from `package.json`.

## Build variables (Cloudflare, Workers & Pages, newdewatacafe, Settings, Build)
| Variable | Value now | Purpose |
|---|---|---|
| `SITE_URL` | `https://newdewatacafe.gungdeweida8.workers.dev` | canonical, hreflang, sitemap, OG URLs. **Change to the real domain when it is connected.** |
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
- [x] Zone `dewatacafe.com` added to Cloudflare (id `7a6224ae5ab89d2e781bf517d22b0fcc`).
- [x] Worker custom domains: `dewatacafe.com`, `www.dewatacafe.com`.
- [ ] Nameservers at Hostinger changed to the two Cloudflare ones (Weida, registrar login).
- [ ] Zone status `active`, then set build variable `SITE_URL=https://dewatacafe.com` and rebuild.
- [ ] Redirect `www` to the apex (Cloudflare redirect rule), after the zone is active.
- [ ] `PUBLIC_INDEXABLE=true` only at launch.
