# DESIGN: Direction (Step 1)

## DECISION (2026-12-05, Weida): Apple-style minimal
Weida asked for clean, modern, minimalist, slightly futuristic, **very little text** (not magazine-like), like Apple's site. Chosen: **Option A base** (white, photo in a rounded card), one inverted black band, big tight type. Only black and white from the shadcn theme (preset unchanged); colour comes from photos only. **All prices in Rupiah** (`Rp 1.300.000`, `formatIdr`), every price with "+17% pajak & service".

Rules this implies: one idea per screen; a heading plus at most one short line; one action (WhatsApp); packages show name and price only; photo-only mosaic with no captions; futuristic = large type, hairlines, blurred sticky header, slow fade-up reveal, hero image settle (transform/opacity only, respects reduced motion).

---
Original options draft below (kept for history), superseded by the decision above.

Status: **options built, no direction chosen yet.** Board: `docs/design-options/index.html` (three 390px phone frames). To view: from the project root run `python -m http.server 8765`, open `http://127.0.0.1:8765/docs/design-options/index.html`.

## Fixed (not up for choice)
- shadcn preset `bbVKEbY` / radix-maia, neutral black and white tokens, Inter Variable, pill buttons (`rounded-4xl`). Warmth comes from photography only.
- One primary action: WhatsApp. Sticky mobile bar: WhatsApp (primary), Call, Map. No email anywhere.
- Prices show `Rp [TBD]` until the owner confirms; every price carries "+17% tax & service".
- Copy in the mocks is **draft**, not approved (Step 5 decides final headlines).

## The three options (same content, three structures)

| | A · Editorial putih | B · Malam gelap | C · Kartu menu |
|---|---|---|---|
| Mood | Calm, clean, premium daylight | Dinner after dark, cinematic | Printed menu, practical |
| Hero | Photo on top, headline below on white | Full-bleed photo, headline over a dark gradient | Headline first, photo mosaic of venue, food and a group |
| Packages | Photo-left list rows | Horizontal swipe cards | Dotted-leader menu card (price column) |
| Theme | Light tokens | Dark tokens (`.dark`, already defined) | Light tokens, grey page, white card |
| Strength | Best with imperfect photos (small images sit in cards); easiest to read for long Indonesian text | Strongest emotion; sunset photo does the selling | Fastest to scan price and what is included; shows food, venue and a real group at once |
| Risk | Less "evening" feeling | Needs high-res hero (best file is 1440px; stretched full-bleed looks soft on desktop); dated or masked guests show larger | Busier; mosaic needs three good photos with consent |

## Recommendation
**A for the base, borrowing C's menu-card rows on the Packages page.** Reason: our photos are 720 to 1440px and several show masked or identifiable guests, so a layout that never blows an image up full-width is safer until originals arrive. If Weida wants the dinner mood, **B** is the second choice and becomes much stronger once a 2000px sunset original exists. Dark mode can stay available as a later toggle either way.

## Open for Weida
1. Pick A, B, C (or a mix, say which parts).
2. WhatsApp button: keep the theme's black button (current), or allow WhatsApp green? (READINESS W7). Mocks use black.
3. Indonesian tone: formal "Anda" (used in mocks) or friendly "kamu/kakak"? (W6).
