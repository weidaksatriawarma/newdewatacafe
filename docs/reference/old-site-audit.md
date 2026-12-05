# Reference: Old Website Audit (thenewdewatacafe.com)

> Scraped 2026-12-05 from https://thenewdewatacafe.com/ (WordPress). Read-only audit to learn what exists, what to keep, and what to fix. New canonical domain: **dewatacafe.com**.

## 1. What the old site is

- WordPress, single long home page, English-titled with Indonesian copy.
- `<title>`: "BEST DINNER IN JIMBARAN BALI - THE NEW DEWATA CAFE"
- Meta description (Indonesian): "BEST DINNER IN JIMBARAN BALI - MAKAN MALAM DI PINGGIR PANTAI. PAKET GRUP, ROMBONGAN, FAMILY, COUPLE, HUBUNGI SEKARANG +62819 9911 7551."
- Contact: WhatsApp links to `wa.me/6281999117551` (confirms number format). Phone shown as +62 819 9911 7551.
- Map: old embed uses `maps.google.com/maps?q=NEW DEWATA CAFE` (a name search, not a place ID).
- Section order: see `client-content.md`.

## 2. Findings (what to improve)

| Area | Old site | New site |
|---|---|---|
| Schema | Only generic `Organization` with **empty name**, a placeholder `sameAs` (`https://x.com/`), no logo URL. **No `Restaurant` schema, no address, no hours, no geo, no rating** | Full `Restaurant` JSON-LD from real data |
| Prices | Shown only inside menu **images** (not searchable, not readable by search or AI) | Prices as real HTML text from `menu.ts` |
| Menu | 4 image flyers + WhatsApp buttons labelled only "CHAT VIA WHATSAPP" | Named cards with price, inclusions, outcome copy and specific CTAs |
| Reviews | Typos ("RIVIEW", "Austalia"), unattributed, no rating | Clean verbatim quotes + real Google rating |
| Language | Mixed ID/EN on one page | Separate EN and ID versions with `hreflang` |
| Map | Name-search embed | Place-ID embed, directions link, Plus Code |
| Video | 3 YouTube Shorts referenced in the meta description (not displayed as clean content) | Embed or link real videos, lazy-loaded |
| Domain | `thenewdewatacafe.com` | `dewatacafe.com`; 301 old to new once live [TBD hosting] |
| Group page | Linked from home ("Paket Makan Malam Grup...") | Rebuild as `/group-dinner-jimbaran` |

## 3. Assets worth reusing (ask client for originals)

| Asset | Old URL (WordPress uploads) | Note |
|---|---|---|
| **Logo** | `/wp-content/uploads/2026/02/Logoo-Baru-New-Dewata-Cafe.jpg` | Thatched hut + sunset over the Bali island shape. Get the vector original |
| **Gallery** | `/2026/02/1.png` to `11.png` (+ `2-1`, `3-1`, `4-1` variants) | About 11 to 14 images. Review quality and licensing |
| **Menu flyers** | `Set-Menu-Favorit-A-B-dan-C-per-1-pax...jpeg`, `Set-Menu-Couple-350.000-per-2-pax...jpeg`, `Set-Menu-Web-650.000-per-4-pax...jpeg`, `Set-Menu-Web-1.750.000-per-10-pax...jpeg` | Transcribed in `menu-and-pricing.md` §F |
| **Payment logos** | `/2026/03/bni.png, bri.png, jcb.webp, mastercard.png, qris.png, visa.png` | Resolves open question 5 (see below) |
| **Videos** | 3 YouTube Shorts (`lCd_6LNUwyM`, `TttwtbM7WXU`, `wBkSHHgJrrc`) | Use as proof; confirm ownership |

Base URL for all uploads: `https://thenewdewatacafe.com/wp-content/uploads`. Download originals into a new folder when building; do not hotlink from the old site, because it may go offline after the move.

## 4. Accepted payments (from old site)

BNI, BRI, JCB, Mastercard, QRIS, Visa. Google adds: credit, debit, NFC mobile payments. Client to confirm cash and any other method.

## 5. Not found on the old site

No analytics ID, no social links, no Instagram or TripAdvisor, no opening hours, no price on the page text, no FAQ, no About page content, no Restaurant schema. These are gaps the new site fills.

## 6. Notes on method

HTML was fetched with `curl`, parsed for structure, images and schema. Menu flyers were downloaded to a scratch folder and read visually. Nothing from the old site was copied into the repo.
