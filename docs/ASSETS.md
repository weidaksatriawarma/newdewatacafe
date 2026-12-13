# ASSETS — Images, Video and Brand Files

Images carry this site (see `QUALITY_BAR.md`). This file tracks every asset we have, need or must replace, and how files are named and optimized.

## 1. What we have (from the old site; see `reference/old-site-audit.md`)

| Asset | Source | Status |
|---|---|---|
| Logo | Sent by owner 2026-12-05 (and `Logoo-Baru-New-Dewata-Cafe.jpg` on old site) | 🟨 Received as a small raster (about 300 px, white background). **Still need vector or high-res original with transparent background** |
| Gallery images | Received from Weida: 85 files, sorted in `reference/image-inventory.md` | ✅ received and sorted; 🟨 consent and originals needed |
| Menu flyers (4) | Set Favorit, Couple, Web 4 pax, Web 10 pax | ✅ Transcribed; flyers themselves are not website art |
| Printed menu photos (in-restaurant) | Shared by owner | ✅ Transcribed; photos are crooked, not for the site |
| Dish photos on flyers (set plates) | Inside flyers | ⬜ Ask for originals; these are the best product images |
| Payment logos | QRIS, BNI, BRI, JCB, Visa, Mastercard (image sent by owner 2026-12-05, same as old site) | ✅ Confirmed set. Heading on the image: "Our Accepted Payment". Replace the raster with official vector brand assets. Third-party marks: use as supplied, do not recolor; on the dark theme place them on a light strip or tile |
| Videos | **5 YouTube Shorts** on the client's channel (@dewatacafe67), listed in `reference/videos.md` | 🟨 Embed via click-to-load facade; watch and review #2, #3, #5 first |

### Logo details (as received)

- Mark: thatched open-air hut on the left, a sailing boat (jukung) in front of an orange-to-yellow sunset disc with birds, over the green shape of Bali and a blue wave line.
- Wordmark: **NEW DEWATA CAFE** in spaced serif capitals between two thin rules.
- Descriptor line: **Seafood Restaurant & Bar**. This supports the bar and alcohol attributes on Google and can be used in the header, About and schema (`servesCuisine`, description). Confirm the "Bar" claim with the owner.
- Colors in the mark: orange, yellow, green, blue, black. The site stays black/neutral (locked theme); the logo brings the only color in the header.
- Problem: on a black or dark header the black text and hut will disappear. Needs a **white / reversed version** and a transparent background. Do not stretch or recolor the raster; ask for the vector. Fallback until then: place the logo on a light rounded tile.
- Favicon: use the hut + sunset mark only (crop), needs a clean source.

## 1a. Real images received (2026-12-05)

85 images from the business's channels were copied into the project, renamed and sorted: **39 usable in `src/assets/`**, the rest in git-ignored `raw-assets/` (watermarked, uncleared, outdated, duplicates, unusable). Full table, tiers, flags and rights notes: `reference/image-inventory.md`. Result: **Unsplash is now only a fallback** for slots with no real photo (a hero-grade sunset, set plates for items we have none).

Main limits: nothing is hero-grade (best is 1440px), many photos show identifiable guests (consent needed), several look dated (masks, 2020 stamps).

## 1b. Placeholder images (Unsplash) until real photos arrive

Decision 2026-12-05: while real photos are still being gathered, use **Unsplash free API** images as **temporary placeholders**, mainly for menu and package cards, so layout and design can be built and reviewed. They are **swapped for real photos later** with no code changes.

**Rules (these soften the "no stock" rule in `QUALITY_BAR.md` for the build phase only)**
1. Placeholders are **temporary and must be replaced before launch**. Release gate: no `placeholder: true` image remains (see checklist below).
2. Never present a placeholder as the real dish, as our food, or as our venue. Use them in the design phase only; the owner and Weida know they are stand-ins.
3. Prefer seafood, grill, beach-sunset and Bali scenes that look like the real thing, so the layout is judged fairly. They will still not match the real plates, so do not finalize copy that describes what the picture shows.
4. Data model: every image goes through `src/data` with `{ src, alt, placeholder: true|false, credit?: { name, url } }`. Swapping to a real photo means changing one entry and flipping `placeholder` to `false`.
5. Visible dev marker (build-time only): a small "PLACEHOLDER" flag in dev mode, never in production.

**Unsplash API facts (checked against the Unsplash docs on 2026-12-05)**
- Needs an app **Access Key** from an Unsplash developer account. Keep it in `.env` (already git-ignored). Never commit it, never ship it in client code.
- **Demo mode: 50 API requests per hour; production approval raises it to 1000 per hour.** Only calls to `api.unsplash.com` count; image files on `images.unsplash.com` do not.
- Use the URLs the API returns (`photo.urls.*`) to display images, and call the **download-tracking endpoint** (`GET /photos/:id/download`) when your app performs a download. Image views through hotlinking are tracked automatically.
- Attribution of photographer and Unsplash is part of the API guidelines. **Verify the exact attribution and hotlinking rules in the current guidelines before implementation** (I confirmed rate limits and the download endpoint; I did not read the full attribution wording).
- Search endpoint: `GET /search/photos` with `query`, `orientation` (landscape / portrait / squarish), `color`, `order_by`.
- Since this is a static site, **fetch once at build time (or with a script run by hand), pick photos, and store the chosen photo IDs and returned URLs in the data file**, rather than calling the API on every page view. This stays far under the demo limit.
- Because production still needs real photos, do **not** invest in production approval for the Unsplash app.

**Process**
1. Weida creates a free Unsplash developer app and provides the Access Key (see `READINESS.md`).
2. A small script searches fixed queries (below) and writes candidates to a review file; Weida picks.
3. Chosen entries go into `gallery.ts` / `menu.ts` with `placeholder: true` and credits.
4. When real photos arrive, replace entries and remove credits.

**Suggested search queries** (one per slot; choose ones that look like Bali beach seafood grills)
`grilled seafood platter`, `grilled fish`, `grilled prawns`, `grilled lobster`, `crab dish`, `mussels`, `calamari`, `fried rice indonesian`, `nasi goreng`, `satay`, `indonesian food table`, `coconut drink`, `jimbaran sunset`, `bali beach sunset dinner`, `beach dinner table`, `balinese dance`, `birthday dinner table`, `group dinner table`.

Social profiles known: Instagram `@newdewatacafe_` and YouTube `@dewatacafe67` (links in `reference/business-facts.md` §0). The Instagram feed is a likely source of real photos and reels; ask the owner for originals rather than saving from the feed, and review the feed for content to feature.

## 2. What we need (shot list)

Ask the owner for originals first. If missing, plan one photo/video session. **No stock food. No AI-generated food or people.**

| Priority | Shot | Used in |
|---|---|---|
| 1 | **Hero:** wide sunset on the beach with tables set, golden hour (landscape and a portrait crop) | Home hero, OG image |
| 1 | **Sunset moment** with guests silhouetted, waves | Hero alt, Maps, About |
| 1 | **The grill:** seafood on the fire, close, steam, flame | Home, Packages |
| 1 | **Set plates:** each package as served, top-down, clean background | Package cards (all sets) |
| 2 | **Balinese dance show** in action | Home, About, Group page |
| 2 | **Table spread:** a full family or group table | Group page, Home |
| 2 | **Couple table** with candle, coconut, welcome drink | Couple set, romantic copy |
| 2 | **Birthday / celebration / decoration** | Group and events |
| 2 | **Live seafood display** (lobster, fish, prawns on ice) | "Pick your seafood" |
| 3 | Entrance, signage, beach path, parking | Maps page |
| 3 | Staff and chef (with permission) | About, trust |
| 3 | Vegetarian dishes | Menu |
| 3 | Short vertical videos: sunset, grill, dance, table reveal (10 to 20 s) | Home, social |

## 3. Quality bar for images

- Real, sharp, well-exposed, properly cropped; consistent color grade
- Min 2000 px on the long edge for hero, 1200 px for cards (originals, not re-saved screenshots)
- Source files have no third-party watermarks, no visible phone UI, no stock. Our own logo is stamped on every site photo by `scripts/watermark.py` (owner request): add new photos to `photo-originals/`, never straight to `src/assets/`
- Permission for any identifiable guests
- Alt text written per image in EN and ID; describe the scene, not "image of food"

## 4. Naming and structure

```
src/assets/
  brand/        logo.svg, logo-mark.svg
  hero/         sunset-beach-tables-landscape.jpg, ...-portrait.jpg
  food/         set-romantic-dinner.jpg, grill-seafood-closeup.jpg, ...
  venue/        beach-sunset-guests.jpg, entrance.jpg
  events/       balinese-dance.jpg, birthday-table.jpg
  payments/     visa.svg, mastercard.svg, qris.svg, bni.svg, bri.svg, jcb.svg
public/         favicon, og-image (1200x630)
```

Descriptive, lowercase, hyphenated filenames (they also help image search). Do not hotlink from the old site.

## 5. Optimization

- Use Astro's image handling (verify current API in Context7) to output AVIF/WebP with `srcset` and `sizes`
- Hero image preloaded; everything below the fold lazy-loaded
- Set width and height to prevent layout shift
- Videos: short MP4/WebM, muted, poster image, never autoplay with sound; or link to YouTube with a lazy facade
- Target total page weight on mobile: < 1.5 MB above the fold [TBD verify]

## 6. Asset tracker

Update this table as assets arrive.

| Asset | Owner action | Received | Reviewed | Approved |
|---|---|---|---|---|
| Logo vector + reversed (white) version, transparent | Send original | 🟨 raster received | ⬜ | ⬜ |
| Hero photo (2000px+) | Send originals / shoot | 🟨 best candidate is 1440px | ⬜ | ⬜ |
| Set plate photos | Send originals | ⬜ | ⬜ | ⬜ |
| Dance show photo or video | Send / shoot | ⬜ | ⬜ | ⬜ |
| Group table photos | Send / shoot | ⬜ | ⬜ | ⬜ |
| Gallery (85 files received) | Weida and owner confirm rights and guest consent | ✅ | ✅ sorted by AI | ⬜ |
| YouTube Shorts: review content, offer in #3, fire dance in #2, personality in #5, music licence | Confirm | ✅ links | ⬜ | ⬜ |
| Payment logos | Download official | ⬜ | ⬜ | ⬜ |
