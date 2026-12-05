# READINESS — What We Need Before Executing

Status as of 2026-12-05. Nothing has been built. This lists what is **ready**, what **blocks which step**, and what I (AI) need from Weida and the owner. Tick items as they are resolved.

## 1. Can start now (no blockers)

| Step | Work | Notes |
|---|---|---|
| 1 | Design direction (2 to 3 options inside the locked theme) | Uses placeholders; needs Weida's taste calls |
| 2b | Unsplash placeholder set | Needs the Access Key (§3) |
| 3 | UI shell (header, footer, sticky bar, base components) | Uses placeholder logo until vector arrives |
| 4 (partly) | Data files with `verified: false` menu entries | Structure and confirmed facts only |
| 5 (partly) | Copy drafts, Indonesian first | Group-facing claims stay [TBD] |

## 2. Decisions needed from Weida (blocks quality)

| # | Decision | Blocks |
|---|---|---|
| W1 | ~~Default language~~ **Resolved: adapts to device language.** Confirm fallback (Indonesian recommended) and URL layout | Step 1, 3, 10 |
| W2 | ~~Design skill~~ **Resolved: Taste Skills Global** (the skills in `~/.agents/skills`; `shadcn-taste` first) | Step 1 |
| W3 | Pick from `IMPROVEMENT_MENU.md` what is **in** for this project (at least Group A, B, C, D basics) | Scope of Steps 6 to 13 |
| W4 | Confirm **no blog, no CMS** stays for now (recorded as D18) | Data layout |
| W5 | Mood references: 2 to 3 websites or photos whose look you like | Step 1 |
| W6 | Tone of Indonesian copy: formal "Anda" or friendly? | Step 5 |
| W7 | Is the WhatsApp-green button allowed, or theme button only? | Step 1, 8 |
| W8 | Is the **contract keyword limit** relevant to the SEO phase? (I have not seen it) | SEO phase |
| W9 | Which Cloudflare account and project name? (`dewatacafe.com` is **not bought yet**; preview URL until then) | Step 12 |
| W10 | **`thenewdewatacafe.com` is held by the old developer**: how will the owner get it back (registrar, hosting, WordPress)? Buy `dewatacafe.com` when ready | Step 12 |

**Note (owner decision):** the owner does not read email. Set up alerts, Search Console, Cloudflare and Google notifications to **Weida's** account, not the owner's email; urgent items are relayed by WhatsApp.

## 3. Access and accounts I need

| Item | Needed for | Notes |
|---|---|---|
| **Unsplash developer app Access Key** | Step 2b | Free; create at the Unsplash developers site. Put it in `.env` as `UNSPLASH_ACCESS_KEY`. Do not paste it in chat logs if avoidable; I will read it from `.env` only |
| **Cloudflare access** (account via the Cloudflare MCP, API token or `wrangler login`) | Step 12 | I will confirm with you before any deploy or DNS change |
| Google Business Profile manager access (or owner does the changes) | Tier 1 GBP items | Owner can do it; I give the exact instructions |
| Analytics choice and access (Cloudflare Web Analytics or GA4) | Step 13 | Owner chooses |
| Search Console / Bing Webmaster ownership | SEO phase | Verified via DNS on Cloudflare |
| GitHub remote and branch plan | Optional | Currently local git only, branch `master` (docs mention `main` as default branch) |

## 4. Information needed from the owner

**Blocking Step 4 (data and prices)**
1. Which menu is **current**: green flyers, teal flyers, or the printed menu? Which year? (open questions 18, 25)
2. Teal flyers: **per person or per set?** Do all flyer prices include the 17% tax and service? Names? (24)
3. Printed Sets A to D and Family Sets: how many guests does each serve? (10)
4. Verify every price I transcribed from photos (`reference/menu-and-pricing.md`).
5. Drinks, beer, cocktails, wine, coffee, desserts, kids menu; a la carte seafood prices per kg (21).

**Blocking Step 5 (copy)**
6. Group facts: max group size, private area, **bus parking**, toilets, **prayer room**, **halal status and alcohol policy**, minimum group size, cancellation and change policy, deposit rule, invoice or receipt, driver and guide terms. (`MARKET_STRATEGY.md` §8)
7. Does the group dinner include the Balinese dance, how long, cost? Show times?
8. Any guarantee, bonus or discount the owner is willing to offer (`COPYWRITING.md` §6)? If none, we write none.
9. Reply time commitment and who answers WhatsApp 10:00 to 23:00.
10. Owner's story: since when, who runs it, what makes it different. (Facts only.)
11. Permission to publish the 4 guest reviews and the Google rating.

**Blocking Step 2 and 6 (assets)** (images received 2026-12-05: see `reference/image-inventory.md`; still need originals at 2000px+, guest consent, rights confirmation)
12. Logo **vector** and a white/reversed version.
13. Original photos and videos (hero, set plates, group tables, dance, sunset, venue, entrance, parking). If none, plan a photo session.
14. Are the old site's gallery images and 3 YouTube Shorts owned by the client?
15. Social links (Instagram, Facebook, TikTok, YouTube, TripAdvisor).

**Blocking Step 12 and later**
16. Hosting and DNS details; redirect plan from the old domain.
17. Current monthly baseline: bookings, covers, average ticket, share of groups. (To measure improvement.)

## 5. Technical facts checked

| Item | Finding |
|---|---|
| Node | v24.14.0 (project requires >= 22.23.4): OK |
| npm | 11.9.0 |
| Installed | Astro and shadcn CLIs present in `node_modules` |
| Cloudflare adapter / Wrangler | **Not installed or configured yet.** Add in Step 12 after checking current setup in Context7 and the Cloudflare docs |
| `.env*` | Git-ignored (good for the Unsplash key) |
| Git | Local repo, branch `master`, one commit; docs and `CLAUDE.md` are uncommitted |
| Theme | `radix-maia`, neutral/black: do not touch |

## 6. Risks to watch while executing

- **Wrong prices published**: mitigated by `verified: false` flags and a release gate.
- **Placeholders slipping into production**: release gate in `QUALITY_BAR.md` §6.
- **Three conflicting menus**: do not publish until the owner resolves them.
- **Unsplash terms**: re-check attribution and hotlinking rules before implementing; keep key out of client code.
- **Static-site limits**: no lead storage and no CMS, so updates need a redeploy and the owner log is the lead inbox.
- **Scope creep**: `IMPROVEMENT_MENU.md` is long; only ticked items are built.

## 7. Suggested first execution order (once W1 to W3 are answered)

1. Step 1 design options (placeholder content) → Weida picks.
2. Step 2b Unsplash placeholders in parallel.
3. Step 3 UI shell.
4. Step 4 data (with unverified flags) while the owner answers menu questions.
5. Step 5 copy in Indonesian, then English, using confirmed facts only.
6. Steps 6 to 9 pages, one gate at a time.

Owner Tier 1 actions (`PRIORITIES.md`) can run in parallel at any time and cost no build effort.
