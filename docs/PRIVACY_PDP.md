# Privacy law and consent (Indonesia first)

Researched 2026-12-08. **This is working research by an AI assistant, not legal advice.** Have an Indonesian lawyer check it before relying on it.

## What applies

| Item | Content |
|---|---|
| UU 27/2022 (Pelindungan Data Pribadi) | In force; two-year transition ended October 2024. Art. 20 needs a lawful basis for processing; consent is one of six, legitimate interest another. |
| PP 33/2026 (implementing regulation) | Promulgated 16 July 2026, applies from **16 January 2027**. Details consent (Art. 32 to 35: free, specific, informed, not deceptive), legitimate interest (needs a written assessment), records of processing, retention policy, cross-border transfers. |
| Supervisory agency | Not yet established as of October 2026; Komdigi oversees meanwhile. |
| Cookie rules | No cookie- or analytics-specific rule was found. |
| Sanctions | Administrative, including fines up to 2% of annual revenue. |

Sources: [UU 27/2022](https://peraturan.bpk.go.id/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf), [Rajah & Tann on PP 33/2026](https://id.rajahtannasia.com/viewpoints/pdp-law-updates-the-pdp-implementing-regulation-is-out-and-it-clarifies-some-key-questions-under-indonesias-pdp-law/), [Hogan Lovells](https://www.hlc.com/en/publications/indonesias-personal-data-protection-law-implementing-regulation-arrives-quietly), [ATD Mori Hamada](https://atdmorihamada.com/storage/2026/09/Newsletter-Indonesia-PDP-Implementing-Regulation-Is-Here-Key-Takeaways-from-GR-33-2026.pdf).

## What the site does

| Processing | Basis relied on | Banner | Visitor control |
|---|---|---|---|
| Booking message (built in the browser, sent by the guest in WhatsApp) | The guest's own request | none | does not send |
| Visit statistics (GA4 through GTM), including WhatsApp taps | Legitimate interest (assessment below) | none | switch on the privacy page |
| Same, visitors in EEA, UK, Switzerland | Consent not collected, so storage is **denied** (cookieless pings only) | none | not needed |
| Ad pixels (only when IDs are set) | **Consent**, every country | small bar | Allow / Decline, equal weight |
| Hosting logs (Cloudflare) | Legitimate interest (security) | none | none |

## Legitimate interest assessment: visit statistics

- **Purpose:** know which pages and sources lead guests to contact the restaurant, and fix what does not work.
- **Necessity:** without counting visits and WhatsApp taps this cannot be known. Only page, source, device type, rough location and button taps are used.
- **Balance:** low impact. No name, phone number, message text or booking date is sent (`src/scripts/track.ts`). No ad use, no sale, no legal effect on anyone. A visitor expects a restaurant site to count visits.
- **Safeguards:** notice on the privacy page, one-tap opt-out, ad storage denied, Google signals and ads personalisation to stay off.
- **Risk that remains:** the examples in the PP 33 elucidation are security, safety and crime prevention; analytics is not named. A stricter reading would require consent. If a lawyer or the agency says so, make statistics wait for consent (change the default in `src/layouts/main.astro`).

## Record of processing (starting point for PP 33)

| Data | From | Goes to | Outside Indonesia | Kept |
|---|---|---|---|---|
| Page views, source, device, rough location, button taps | browser | Google Analytics | yes (Google) | 14 months (set 2026-12-08) |
| IP address, request data | browser | Cloudflare | yes | Cloudflare's log policy |
| Chat messages | guest | restaurant's WhatsApp | yes (Meta) | [TBD: owner decides] |
| Ad events (when on) | browser | Meta, TikTok, Google | yes | each platform's policy |

## Open items before 16 January 2027

- [ ] Legal name of the business that is the data controller (PT, CV or person).
- [ ] Retention: GA4 is 14 months (done); state it on the privacy page; decide how long WhatsApp chats are kept.
- [ ] In GA4: Google signals off (confirmed 2026-12-08); still to check: ads personalisation and Google's data processing terms.
- [ ] Staff: answer access, correction and deletion requests **within 72 hours**.
- [ ] Decide what to do if data leaks (notify within 72 hours).
- [ ] Lawyer review of the privacy text and of this assessment, including cross-border transfer wording.
