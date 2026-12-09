# Reference: Image Inventory (received 2026-12-05)

> 85 files were received in `Downloads/newdewatacafe-image` and **copied** (originals untouched) into the project, renamed, and sorted. Source types: Facebook/Instagram-style downloads (`*_n.jpg`), Instagram posts (numbered PNGs with a logo watermark), screenshots of Google Maps photos, and one logo. Tracking sheet: `docs/ASSETS.md`. Rename map (old name to new path): `raw-assets/_rename-map.json` (git-ignored, local only).

## 1. Where everything is

| Folder | Files | Tracked in git? | What |
|---|---|---|---|
| `src/assets/food/` | 12 | yes | Set plates, platters, close-ups |
| `src/assets/venue/` | 12 | yes | Sunset, beach tables, ambience |
| `src/assets/groups/` | 13 | yes | Group, family and corporate dinners (people visible) |
| `src/assets/romantic/` | 1 | yes | Couple table with neon heart |
| `src/assets/brand/` | 1 | yes | Temporary 300px logo |
| `raw-assets/instagram-posts/` | 10 | **no (git-ignored)** | 1080x1350 Instagram posts with the logo watermark baked in; 14 MB; great content, wrong for the site until clean originals exist |
| `raw-assets/maps-screenshots/` | 19 | **no** | Screenshots of Google Maps photos; 40 MB; **rights unclear** (Maps photos are often uploaded by guests, not the business) |
| `raw-assets/social-frames/` | 3 | no | Instagram frames with "FAMILY DINNER" or "SUNSET TIME" overlays |
| `raw-assets/watermarked/` | 2 | no | Phone watermark "SHOT ON REDMI 7" |
| `raw-assets/outdated/` | 1 | no | Old promo poster (old prices) |
| `raw-assets/unusable-screenshots/` | 7 | no | Phone screenshots with status bars and UI |
| `raw-assets/duplicates/` | 4 | no | 1 exact duplicate, 3 near-duplicates |

Why `raw-assets/` is ignored: it holds about 55 MB of heavy or uncleared files, and the repo should not carry images whose rights are unknown. `.gitignore` already lists it. To track any of them later, move the file into `src/assets/` once approved.

## 2. Quality tiers

- **A / A-**: good enough for the site now (product shots, strong sunset/table images). Still below ideal hero resolution.
- **B**: usable in gallery or cards, but people are identifiable (consent) or the image is edited, small, or dated.
- **C**: low-res (under 500px) or temporary; use only small, or replace.

## 3. Usable images (`src/assets/`)

| New file (`src/assets/`) | Original | Size | Tier | Suggested use | Flags |
|---|---|---|---|---|---|
| `food/food-set-spread-soup-rice-vegetable-red-cloth-01.jpg` | `119599656_125112385990289_462282…` | 960x960 | A | Packages cards (set plates), Home | clean product shot |
| `food/food-set-spread-satay-fish-red-cloth-02.jpg` | `119603773_125112369323624_512879…` | 960x960 | A | Packages cards, Home | clean product shot |
| `venue/venue-sunset-long-tables-beach-wide-low-res.jpg` | `119685131_125112412656953_588878…` | 480x480 | C | Do not use large | 480px, low-res |
| `venue/venue-sunset-long-table-aisle-portrait.jpg` | `124083757_149158316919029_707593…` | 585x1040 | B | Group page, mobile hero crop | 585x1040, no faces |
| `food/food-grilled-seafood-platter-styled-01.jpg` | `124794943_150047923496735_454911…` | 853x853 | A | Home offer, Packages, social | styled studio-quality |
| `food/food-grilled-seafood-platter-styled-02.jpg` | `124851975_150047920163402_681849…` | 853x853 | A | Home offer, Packages | styled studio-quality |
| `food/food-grilled-seafood-platter-crab-prawn-03.jpg` | `126337606_153640039804190_874285…` | 853x853 | A | Packages (Family sets), Home | styled; has a near-duplicate |
| `food/food-crab-closeup-orange-sauce.jpg` | `126474670_153640043137523_150089…` | 853x853 | B | Menu detail, seafood section | soft focus |
| `venue/venue-sunset-pink-sky-flag-beach.jpg` | `126867256_153640046470856_181251…` | 1440x1440 | A- | Hero candidate (best resolution here) | 1440px; still below ideal hero size; Indonesian flag, no faces |
| `food/food-lobster-display-platter-live-seafood.jpg` | `127191277_156187242882803_808531…` | 1080x1080 | B | Live seafood section | busy, 1080px |
| `food/food-grilled-prawns-fried-chicken-platter.jpg` | `128451436_163348558833338_553925…` | 853x853 | A | Packages (sets with prawn and chicken) | styled; has a near-duplicate |
| `groups/group-indoor-long-table-hijab-guests.jpg` | `128905104_163348562166671_770130…` | 780x780 | B | Group page (domestic groups) | identifiable guests; indoor seating; masks, dated |
| `food/food-crab-black-pepper-closeup.jpg` | `130757238_172426714592189_821463…` | 480x480 | C | Menu detail only | 480px, low-res |
| `groups/group-six-women-beach-table-restaurant-backdrop.jpg` | `130914068_176683340833193_661857…` | 960x960 | B | Group page | identifiable guests; restaurant building visible |
| `food/food-lobster-closeup-low-res.jpg` | `131050999_172426704592190_488585…` | 426x426 | C | Do not use large | 426px, low-res |
| `venue/venue-beach-dining-guests-overcast-dusk.jpg` | `131067943_172426711258856_457394…` | 720x720 | B | Maps, About | people, overcast |
| `food/food-grilled-giant-prawns-closeup.jpg` | `131078353_172426707925523_185467…` | 480x480 | B | Seafood section, social | 720px |
| `venue/venue-decorated-long-table-flowers-dusk-low-res.jpg` | `131336524_172426701258857_792826…` | 480x480 | C | Group page small only | 480px; great concept, request original |
| `groups/group-five-women-dewata-sign-beach.jpg` | `131520297_176683347499859_459180…` | 960x960 | B | Gallery | identifiable guests |
| `food/food-table-spread-many-dishes-soup-red-cloth.jpg` | `131942377_176683350833192_661407…` | 1044x1044 | A | Group sets (Web 10 pax style) | good for group page |
| `groups/group-corporate-team-dewata-sign-sunset-01.jpg` | `134154980_187317369769790_599433…` | 960x960 | B | Group page (corporate) | identifiable team; small date stamp 2020 |
| `groups/group-corporate-team-dewata-sign-sunset-02.jpg` | `134561924_187317373103123_698044…` | 960x960 | B | Group page (corporate) | identifiable team; small date stamp 2020 |
| `venue/venue-sunset-pink-purple-sea-edited.jpg` | `157500979_230103222157871_275741…` | 960x960 | B | Background or divider | heavily color-edited |
| `venue/venue-sunset-swing-beach-edited.jpg` | `158848861_230103218824538_774890…` | 960x960 | B | Photo-spot / About | edited; swing is a photo spot |
| `groups/group-family-dinner-neon-heart-dusk-01.jpg` | `194307018_293289279172598_828818…` | 720x720 | B | Group page (family) | identifiable; masks, dated |
| `venue/venue-beach-dining-overview-heart-sign-dusk-01.jpg` | `194525359_293289275839265_552148…` | 720x720 | B | Home gallery, Maps | people, 720px |
| `venue/venue-sunset-dinner-tables-golden-sky.jpg` | `195036449_293289282505931_802697…` | 934x934 | A- | Home, group page | strong sunset; diners from behind; 934px |
| `romantic/romantic-sunset-rose-heart-beach.jpg` | owner WhatsApp photo 2026-12-09 | 1200x1200 | A | Candle light page hero (1st), Gallery | guests seen from behind; one jacket has a barber-shop logo |
| `romantic/romantic-table-rose-heart-candles-day.jpg` | owner WhatsApp photo 2026-12-09 | 1200x1600 | A | Candle light page (2nd), Gallery | no people |
| `romantic/romantic-couple-swan-towels-neon-heart-night.jpg` | owner WhatsApp photo 2026-12-09 | 1200x1600 | A- | Candle light page (3rd), Gallery | **faces visible: confirm guest consent before launch** |
| `public/video/reel-candle-light-dinner.mp4` (+ `.jpg` poster) | owner WhatsApp video 2026-12-09 | 480x864, 34 s, 2.9 MB | B+ | Candle light page, Gallery | guests seen from behind; sand lettering not readable. The old `romantic-table-neon-heart-candle-night.jpg` was replaced.
| `venue/venue-beach-dining-overview-heart-sign-dusk-02.jpg` | `196548695_293291109172415_998628…` | 720x720 | B | Gallery | people, 720px; similar to -01 |
| `venue/venue-beach-dining-tables-flag-dusk.jpg` | `196994778_293291105839082_612538…` | 924x924 | B | Gallery, Maps | people, 924px |
| `groups/group-woman-neon-heart-coconuts-dinner.jpg` | `197518295_288433732991486_275014…` | 1080x1080 | B | Gallery | identifiable guest; black bars to crop; exact duplicate removed |
| `venue/venue-dinner-tables-red-bows-dusk.jpg` | `199168372_293289285839264_145760…` | 924x924 | B | Gallery, group page | people, 924px |
| `groups/group-family-dinner-neon-heart-dusk-02.jpg` | `199271597_293291102505749_609497…` | 720x720 | B | Group page (family) | identifiable; masks, dated |
| `groups/group-family-indoor-table-01.jpg` | `470149964_1103660674802117_71476…` | 960x720 | B | Group page (family) | identifiable; masks, dated |
| `groups/group-family-indoor-table-02.jpg` | `470157706_1103660774802107_38625…` | 960x720 | B | Group page (family) | identifiable; child visible; masks, dated |
| `groups/group-dinner-table-12-food-sunset.jpg` | `472684726_1119332949901556_81538…` | 1280x960 | A- | Group page, Home | 1280px; shows table number and real food; people partly visible |
| `groups/group-guests-heart-sign-sunset-red-white-01.jpg` | `904863256_1674933721008140_70430…` | 1064x1064 | B | Gallery | identifiable guests; pet dog in frame |
| `groups/group-guests-heart-sign-sunset-red-white-02.jpg` | `905239078_1674933751008137_85803…` | 1079x1079 | B | Gallery | identifiable guests; masks, dated |
| `brand/brand-logo-new-dewata-cafe-300px.jpg` | `Logoo-Baru-New-Dewata-Cafe-300x3…` | 300x300 | C | Temporary logo only | 300px raster on white; need vector and white version |

## 4. Key findings

1. **The content is strong.** We now have real sunset dinners, groups, couples, styled platters, the neon-heart sign and the beach setup. This is the proof the site needs, much better than stock.
2. **Resolution is limited.** The best file is 1440px. Most are 720 to 1080px because they came from social media. **No file is hero-grade for a full-width desktop hero (2000px+).** Ask for the originals from the phone, the camera, or Meta Business Suite (the original uploads), not from the feed.
3. **Many photos show identifiable guests** (including a child, and hijab-wearing guests). Get permission, or choose images with people from behind, or crop. Group photos are valuable for the main market, so ask the owner which guests agreed.
4. **Dated images:** several show face masks and one pair carries a 2020 date stamp, so they look like 2020 to 2021. For a 2026 site, prefer newer shots when available.
5. **Hours conflict:** the sign board in a Maps screenshot says "Open from 11.00 am to 23.00 p.m." while the owner says **10:00 to 23:00**. Confirm which is current and update the sign.
6. **Personal names in an image:** one romantic setup spells guest names in rose petals (`raw-assets/instagram-posts/ig-romantic-setup-rose-petals-guest-names-watermark`). Do not publish without the couple's consent.
7. **Competitor in frame:** one night photo shows a neighbour's seafood sign (`maps-night-beach-dancer-neighbor-sign`). Do not use.
8. **Old promo poster** (`outdated-promo-new-normal-samudera-3-couple`) shows old per-couple prices. **Do not publish; do not treat as current pricing.**
9. **Live seafood tanks** are visible at the entrance (`maps-entrance-night-live-seafood-tanks`), and a lobster display exists. This supports the "pick your seafood" section. Request clean original photos.
10. **Rights:** the `*_n.jpg` files look like the business's own Facebook/Instagram posts. The Maps screenshots are probably guest-uploaded. Ask the owner to confirm they own or may use every image.

## 5. Gaps (still needed)

- Hero-quality landscape sunset photo (2000px+) with tables set, no faces
- Set plate photos for each current set (clean top-down, consistent), ideally matching the confirmed menu
- The Balinese dance and fire dance in action
- A large group (30+) arrangement, and the bus-friendly arrival area
- Indoor seating and covered area (rain plan)
- Clean logo (vector, white version)
- Newer photos without masks

## 6. Rules for using these images

- Use `src/assets/` files only; do not hotlink or copy from `raw-assets/` into pages without approval.
- Every image goes through `src/data/gallery.ts` with `alt` in ID and EN, `placeholder: false`, a `tier`, and a `consent` flag.
- **Never publish an image with a recognisable face unless `consent` is confirmed.**
- Convert and resize at build time (AVIF/WebP, responsive sizes); never ship the raw 1080px JPEGs unoptimised.
- Tier C files must not be shown larger than their native size.
- Unsplash placeholders (`ASSETS.md` §1b) are now needed only for slots with no real photo (hero, set plates for items we have none).
