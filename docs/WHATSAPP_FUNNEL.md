# WHATSAPP_FUNNEL — Lead Capture, Filtering and Owner Handoff

**Goal:** every visitor action leads to WhatsApp, and every lead arrives **structured and pre-qualified**, so the owner reads one message, knows who, when, how many, what and where, and can close fast. More leads, better leads, less back-and-forth.

**Number:** +62 819 9911 7551 → `https://wa.me/6281999117551?text=<url-encoded message>`

No backend in v1. The form runs in the browser and builds the message. The guest sends it from their own WhatsApp. (We cannot see or store leads, so the owner's chat is the lead inbox. See §8 for measuring.)

---

## 1. Principle: ONE destination, two doors

| Door | When | What happens |
|---|---|---|
| **Booking form** (primary) | "Book", "Reserve", package CTAs, group CTA | Short step-by-step form → structured WhatsApp message |
| **Quick chat** (secondary, small link) | "Just have a question", "Ask today's seafood price" | Opens WhatsApp with a short pre-filled starter, no form |

Everything else (call, directions) is secondary and tracked, but the design always pushes to WhatsApp first. No email forms, no contact page forms.

**Trade-off to track:** more form fields = fewer but better leads. Start with the short form below and test (see `BACKLOG.md`). The quick-chat door keeps casual visitors from leaving.

## 1b. WhatsApp only: no email (owner decision)

The owner rarely looks at email. Therefore:
- No email address on the site, no `mailto:` links, no email contact form, no newsletter signup.
- The booking form has **no email field** (name, occasion, date, time, guests, package and the rest are enough; WhatsApp already identifies the guest by number).
- No "we will email you" language anywhere. Confirmations happen in the WhatsApp chat.
- Schema and Google Business Profile use the phone and website only (no `email` property).
- Agent and guide requests, group quotes, rate-sheet requests and proposals all go through WhatsApp.
- Fallback for people who truly cannot use WhatsApp: the **Call** button (phone number is the same). No email fallback.

## 2. Where the form appears

- Sticky mobile bar button **"Book on WhatsApp"** (opens the form sheet)
- Every package card **"Book this set"** (opens form with the package pre-selected)
- Hero primary CTA
- Group page: **"Get my group quote"** (opens the group form variant)
- `/reservation` page (the form inline)
- Maps page: "Reserve a table" under the map
- Footer CTA

Implementation note for later: one React island (shadcn `Sheet` or `Dialog` + `Form` pieces, in the locked theme) reused everywhere, with props for pre-selected package and mode (`booking` | `group` | `seafood-price`).

## 3. Form fields (qualification built in)

Keep it to about 6 to 8 taps. Mobile first, large controls, progress shown ("Step 2 of 3").

**Step 1: The evening**
| Field | Type | Required | Why it helps the owner |
|---|---|---|---|
| Occasion | Chips: Couple / Family / Friends / Birthday / Wedding or celebration / Company or group / Tour group | Yes | Picks the right pitch and decoration upsell |
| Date | Date picker (not in the past) | Yes | Lets the owner check capacity |
| Arrival time | Chips: 4:30 pm (sunset) / 5:30 pm / 6:30 pm / 7:30 pm / Later | Yes | Sunset seating; kitchen planning |
| Guests | Stepper adults + children | Yes | Table size, set choice |

**Step 2: The menu**
| Field | Type | Required | Why |
|---|---|---|---|
| Package | Select from `menu.ts` (Set Favorit, Couple, Web, Sets A-D, Family Sets) or "Help me choose" or "Pick live seafood (ask price)" | Yes | Closes faster, shows budget level |
| Dietary notes | Chips: Vegetarian / No pork? / Allergy (text) / None | No | Avoids day-of surprises |
| Extras | Chips: Decoration / Birthday cake or song / Drinks package / Bali tour combo / Private transport | No | Upsell signal, higher ticket |
| Pick-up area | Text, shown only if transport chosen | If transport | Quote transport |

**Step 3: You**
| Field | Type | Required | Why |
|---|---|---|---|
| Name | Text | Yes | Personal reply |
| Anything else | Text, short | No | Special requests |
| Reply language | EN / ID | Yes | Owner replies in the right language |

The WhatsApp number comes from the guest's own account, so we do not ask for it.

**Domestic tour-group variant** (origin city, agency or organisation, group type, bus count, bus parking, budget per person, invoice/DP need, agent name): see `MARKET_STRATEGY.md` §4. This is the **main** flow, so design and test it first.

**Group variant** (10+ guests or occasion = company / tour / wedding): adds **Company or group name**, **Budget per person (range chips)**, **Need a private area / seating plan?**, **Payment plan needs (deposit, invoice)**, and **Tour agent name** if from an agent.

## 4. Message the owner receives (structured, scannable)

Plain text, short labels, easy to read on a phone and to copy into a booking note. Language follows the page language.

```
🔔 NEW RESERVATION REQUEST – dewatacafe.com
Ref: NDC-241205-A7K2

Name: [Name]
Occasion: [Couple / Birthday / ...]
Date: [Sat, 12 Dec 2026]
Arrival: [5:30 pm]
Guests: [4 adults, 1 child]
Package: [Set Web 4 pax – Rp 650.000 (+17%)]
Extras: [Decoration, Private transport]
Pick-up: [Kuta, Legian]
Dietary: [Vegetarian x1]
Notes: [Please seat us near the beach]
Reply in: [English]
Source: [Home / Packages / Group page / Maps]

Please confirm availability and total. Thank you!
```

Rules:
- A **Ref code** (`NDC-YYMMDD-XXXX`, made in the browser) lets the owner and guest refer to one request and lets us match later in the monthly log.
- Show the **guest a preview** of the exact message before they tap "Send on WhatsApp". No hidden tracking text. Source is a plain, visible line.
- Keep under ~800 characters; WhatsApp links break when the text is too long.
- Prices come from `menu.ts`; the message quotes the package price **and** "+17%".
- If a field is empty, drop that line (no "N/A" noise).
- Indonesian version mirrors it ("PERMINTAAN RESERVASI BARU", "Tanggal", "Jam datang", "Jumlah tamu", "Paket", ...).

**Quick-chat starters** (no form):
- General: `Hi New Dewata Cafe, I have a question about dinner at Jimbaran Bay.`
- Seafood price: `Hi, what is today's price for [live lobster / fish]? We are [ ] guests tonight.`
- Both include `Ref: NDC-...-XXXX (Quick chat)` so they can be counted.

## 5. Lead quality: how the funnel filters

The form itself filters. Visitors who finish it have shown intent and provided what the owner needs.

| Signal | Meaning | Owner action |
|---|---|---|
| Date within 7 days + guests + package | **Hot** | Reply within minutes; confirm table |
| Date later, package chosen | **Warm** | Confirm and ask deposit (if owner uses one) |
| "Help me choose" / quick chat | **Browsing** | Send the package ladder and ask date and guests |
| Group variant, 10+ guests | **High value** | Owner or manager replies; send group menu and quote |
| Tour agent / company | **Partner** | Offer B2B terms (backlog) |

Optional (owner decides): add a visible **lead tag** in the message such as `Priority: Hot/Warm/Group`, derived from the rules above. Show it to the guest too, or keep it out of the message and only use it for the owner's log. **Do not hide anything from the guest.**

Anti-junk measures that do not hurt real guests: required fields, date validation, sensible guest limits, and the fact that the guest must tap send in WhatsApp (most spam never will). No captcha needed in v1.

## 6. Owner side: speed and process (the form is only half the win)

Lead quality is wasted if replies are slow. Agree these with the owner:

- **Reply target:** [TBD, suggest within 15 minutes during 10:00 to 23:00]. Show an honest expectation on the site only once the owner commits.
- **WhatsApp Business app:** use a Business account with a profile (address, hours 10:00 to 23:00, website dewatacafe.com, catalog), **quick replies** and **labels** (New, Hot, Confirmed, Paid, Group). (Verify features in the app; owner may already use it.)
- **Away message and greeting** for after hours.
- **Reply templates** (owner edits):
  - Confirm: "Thank you [Name]! Table for [N] on [date] at [time] is available. [Package] = Rp [total incl. 17%]. To confirm, [deposit/transfer instructions if any]."
  - Sold out: offer the nearest time or day.
  - Group: send the group menu, quote and a seating plan.
- **Confirmation message** includes: date, time, guests, package, total, arrival-before-17:30 reminder, address, Maps link.
- **Follow-up** the day before, and a review request after the visit (see `BACKLOG.md`).

## 6b. Owner reporting and alerts go through WhatsApp too

Because email is not read, nothing important may depend on it:
- **Lead log:** a simple monthly WhatsApp-friendly format (ref code, outcome, covers, spend, source) that the owner can post in one chat or send to Weida. No emailed spreadsheets.
- **Weekly summary:** Weida sends the owner a short WhatsApp message (visits, WhatsApp clicks, form sends, top pages, anything broken). Owner replies in the same chat.
- **Site alerts** (downtime, Search Console issues, review alerts): sent to **Weida**, who relays anything urgent to the owner by WhatsApp. Do not set the owner's email as an alert recipient.
- **Google Business Profile notifications, review alerts and Meta/Instagram messages:** make sure they are handled by someone who actually reads them; the owner's WhatsApp Business is the main inbox.
- **Reply SLA** applies to WhatsApp only (`§6`).

## 7. Conversion design rules for the CTA and form

- WhatsApp green is a **functional exception** to the black theme only if the client approves; otherwise use the theme's primary button and the WhatsApp icon. **Do not retheme.**
- CTA text is specific ("Book my sunset table", "Get my group quote"), per `COPYWRITING.md`.
- Under the button: honest microcopy ("Takes 30 seconds. You'll confirm on WhatsApp.")
- Show proof next to the CTA: Google rating, 1 quote.
- Never block: if the form breaks, the "Chat now" link still works.
- Works with one thumb at 375 px; keyboard and screen-reader friendly; dates use native pickers where possible.
- Pre-select the package from the card the guest tapped; pre-select the occasion from the page (group page = group variant).
- Save progress in the page session only (no storage of personal data beyond the tab).
- Fast: the form is a lazy-loaded island so it does not slow the first paint.

## 8. Measurement (so we can improve)

Because there is no backend, measure at the click and from the owner's chat:

| Event | When | Properties |
|---|---|---|
| `cta_view` / `cta_click` | CTA seen / tapped | location, package |
| `form_open`, `form_step_complete`, `form_abandon` | Form usage | step, package |
| `whatsapp_send_click` | Guest taps "Send on WhatsApp" | ref, package, guests bucket, occasion, days-ahead bucket, mode, source page, language |
| `quick_chat_click` | Quick-chat link | topic |
| `call_click`, `directions_click` | Secondary actions | page |

Do **not** send names, notes or phone numbers to analytics. Only the bucketed, non-personal fields above.

**Monthly lead log (owner):** for each Ref code: replied time, outcome (confirmed, no reply, declined), covers, spend, source. Match by Ref. This gives lead→close rate, average ticket and response time, the numbers that drive cash flow. Provider and a simple log template: [TBD], see `BACKLOG.md`.

**Key rates to improve:** CTA click rate, form completion rate, send rate (clicked send / form complete), reply time, close rate, average ticket, group share.

## 9. Open questions (for the owner)

1. Who answers WhatsApp, in what hours, and what reply time can we promise?
2. Does the owner use WhatsApp Business? Is a second number or a team inbox needed?
3. Is a deposit or prepayment required for groups or high season? How is it paid (transfer, QRIS)?
4. Are the flyer prices (Favorit, Couple, Web) current, and which packages go in the form? (PRD open question 18)
5. Can the owner handle 10+ guest groups on the same number, or should group requests go to a manager's number?
6. Approve the WhatsApp-green button, or keep the black theme button only?
7. Is the Ref code useful to the owner or just noise?

## 10. Definition of done (funnel)

- [ ] All main CTAs open the booking form; quick-chat link available
- [ ] Message matches §4 and previews before send, in EN and ID
- [ ] Prices in the message come from `menu.ts` with "+17%"
- [ ] Group variant triggers correctly
- [ ] URL length safe; works on iOS Safari and Android Chrome with and without the WhatsApp app (web fallback)
- [ ] Analytics events fire without personal data
- [ ] Owner has seen real sample messages and approved the format
- [ ] Reply templates and WhatsApp Business setup handed to owner
