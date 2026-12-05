# Reference: YouTube Videos to Embed

> **Update 2026-12-05:** Weida confirmed all listed videos are reviewed; #1, #2, #4 are `status: ok` in `src/data/videos.ts`. #3 (price offer) and #5 (personality) are still not embedded; say if they should be added.

> Supplied by Weida 2026-12-05. Metadata read from YouTube's public oEmbed (titles, channel). I have **not watched the videos**; contents below are inferred from titles and must be reviewed before embedding. Source of truth for `src/data/videos.ts`.

**Channel:** Dewata Cafe, https://www.youtube.com/@dewatacafe67 (same name as the business; client-owned presumed, owner to confirm). Add this channel to the site's social links.

All five are **YouTube Shorts, vertical 9:16**.

| # | Video ID | URL | Title (as published) | Topic | Suggested use | Review before use |
|---|---|---|---|---|---|---|
| 1 | `1nwpJ73MzUg` | youtube.com/shorts/1nwpJ73MzUg | Sunset Dinner di Jimbaran Bali - The New Dewata Cafe | Sunset dinner | **Home**, top of the video strip | Check what is shown (real venue, no wrong claims) |
| 2 | `VNilZf5Jk3g` | youtube.com/shorts/VNilZf5Jk3g | Dinner Group with Fire Dance at New Dewata Cafe - Jimbaran Bali | Group + fire dance | **Group page** hero video, Home | **Title mentions "Fire Dance":** confirm the fire dance is a regular part of the show before writing it in copy |
| 3 | `raaq1d_da0I` | youtube.com/shorts/raaq1d_da0I | HARGA SPESIAL! Makan Malam di Pantai Jimbaran Bali Cocok Untuk Grup/Rombongan | Group special price | **Group page** | ⚠ **May state prices or an offer.** Watch it: any price, discount or date in it must match the current menu and be valid, or it must not go on the site |
| 4 | `wBkSHHgJrrc` | youtube.com/shorts/wBkSHHgJrrc | Dinner Grup di Pinggir Pantai Jimbaran di Ditemani Tarian Bali | Group + Balinese dance | **Group page**, Home | OK to confirm; was on the old site |
| 5 | `TttwtbM7WXU` | youtube.com/shorts/TttwtbM7WXU | KAGET! MIMI PERI Mampir & Teriak "SAHUR!!" | Visit by a third-party personality | Lowest priority (**About / video gallery only**) | ⚠ Features a named personality and a Ramadan "sahur" joke. Confirm the person agreed to appear on the business site and that it is on-brand. Do not use it in hero or group sections; the tone does not fit a group-booking page |

**Not in the new list (was on the old site):** `lCd_6LNUwyM` "PENASARAN? Rekomendasi Tempat Dinner Jimbaran Yang Cocok Untuk Couple/Honeymon" (couple/honeymoon, title has a typo "Honeymon"). Keep as an optional extra for the couples audience if Weida wants it.

## Where they appear (all in the display phase)

| Page | Block | Videos |
|---|---|---|
| Home | "See the evening" strip: 3 videos, horizontal swipe on mobile | #1, #2, #4 |
| Group dinner page | "Dinner for groups" video block | #2, #4, #3 (after the price check) |
| About or a video gallery section | Remaining videos | #5 (and optional `lCd_6LNUwyM`) |
| Footer / social | Link to the YouTube channel | channel |

No new page is created; this is a section. Weida can ask for a dedicated `/videos` page later (`IMPROVEMENT_MENU.md` A15).

## How to embed (spec for the build; verify current docs first)

Use a **click-to-load facade**, never five live iframes on page load:

1. Show a poster image (the YouTube thumbnail `https://i.ytimg.com/vi/<ID>/hqdefault.jpg`, or our own optimized still once we have one) in a 9:16 card with a visible play button, the video title as accessible label, and a short caption in the page language.
2. On click or keypress, **replace the poster with the iframe** `https://www.youtube-nocookie.com/embed/<ID>` with `autoplay=1`, `playsinline=1`, `rel=0` (check current parameter behaviour in the YouTube IFrame API docs, since some parameters changed), `title` set, `allow="autoplay; encrypted-media; picture-in-picture; fullscreen"`, `referrerpolicy="strict-origin-when-cross-origin"`, `loading="lazy"`.
3. Fixed aspect ratio box (`aspect-ratio: 9 / 16`, max height about 70vh on mobile) to prevent layout shift.
4. Mobile: horizontal scroll-snap strip. Desktop: row of 3 with the others behind a "More videos" control.
5. Accessibility: the card is a real `<button>`, keyboard operable, focus visible, labelled in the page language ("Play video: ..."). Provide the title text on the page so the content is crawlable.
6. Privacy and speed: no YouTube request until the user clicks (except the thumbnail). Do not load the YouTube iframe API script site-wide.
7. Cloudflare headers (when set): allow `frame-src https://www.youtube-nocookie.com` and `img-src https://i.ytimg.com` if a Content-Security-Policy is used.
8. Data: `src/data/videos.ts` entries: `{ id, title, titleEn, topic, usedOn[], status: 'ok'|'review', durationSec?, uploadDate? }`. Only entries with `status: 'ok'` ship to production; `review` entries show in preview only.
9. Schema: `VideoObject` (name, description, thumbnailUrl, uploadDate, embedUrl) belongs to the SEO phase and needs `uploadDate`, which oEmbed does not give; fetch from the YouTube page or channel at that time.
10. Copyright: the videos are on the business's own channel; confirm any music in them is licensed for commercial use (YouTube Shorts audio library tracks can be restricted off-platform) [owner to confirm].

## Open items

1. Watch all five and write a one-line honest description each (what is actually shown).
2. Verify #3's offer and #2's fire dance.
3. Decide on #5 (personality) and whether to include the old couple video.
4. Confirm the channel belongs to the owner and that music is cleared for the website.
5. Poster images: use YouTube thumbnails now, replace with our own stills when photos arrive.
