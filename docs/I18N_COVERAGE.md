# I18N_COVERAGE: which pages and texts are translated

Written 2026-12-16 for people and AI agents. Read this before adding a page or text, and before saying "all pages are multilingual". Strategy and keywords per language: `MULTILINGUAL_SEO_GEO.md`.

## How the languages work

- 8 languages: Indonesian `id` (root `/`), English `en`, Chinese `zh`, Russian `ru`, Korean `ko`, French `fr`, Japanese `ja`, Hindi `hi`. Each page has its own URL per language with `hreflang`. List and settings: `locales` in `src/data/i18n.ts`.
- **UI text:** `src/data/i18n.ts` holds `id` and `en` (`base`). The six added languages live in `src/data/locales/<code>.ts`. The `UI` type (`Widen<typeof base.en>`) makes a missing key in any added language a type error, so `npm run typecheck` catches it.
- **Data with two languages** (`menu.ts`, `facilities.ts`, `gallery.ts`, `reviews.ts`): written as `{ id, en }`, read with `tr(text, locale)`. The added languages look the text up **by the English string** in `locales/<code>.ts` (`data` map). If the English string is changed, the lookup misses, `tr()` warns `[i18n] missing <lang>: ...` in the build and shows English. Change the English string and the six locale files together.
- **WhatsApp messages** are always Indonesian or English (the staff reply in those two only). Other languages add "Guest language: ...".
- **Routes:** `src/pages/*.astro` (Indonesian), `src/pages/en/*.astro` (English), `src/pages/[lang]/[...page].astro` (all other languages). A new page needs: the file in all three places, its slug in `Slug` (`i18n.ts`), `slugs` and the `pages` map in `[lang]/[...page].astro`, `llms.txt.ts`, and an SEO title and description.

## Status per page (checked 2026-12-16, `dist/`, 138 pages)

All 20 page types exist in all 8 languages (160 pages) plus `/404` and `/review-qr`.

| Page | id | en | zh ru ko fr ja hi | Note |
|---|---|---|---|---|
| Home, About, Contact, Events, FAQ, Gallery, Group, Links, Map, Menu, Packages, Privacy, Reserve, Romantic | full | full | full | Own text in every language. Native proofreading still open (`TODO.md`) |
| Reviews | full | full | full UI, quotes in the original language plus a translation | Intended: the original review text is kept (English or Indonesian) |
| **Agent `/agent`** | full | full | full (machine-written, not proofread) | Text in `src/data/partner.ts` (id, en) and `src/data/b2b/<code>.ts` (zh, ru, ko, fr, ja, hi). SEO title and FAQ schema follow the language. The WhatsApp prefill stays Indonesian or English (the team reads those) |
| **Guide `/guide`** | full | full | full (not proofread) | Same files |
| **Facts `/facts`** | full | full | full (not proofread) | Headings in `src/data/facts.ts` (id, en) and `src/data/b2b/<code>.ts`. Fact rows go through `tr()` |
| **Plan `/plan`**, **Surabaya `/surabaya`** | full | full | full (not proofread) | Text in `src/data/visit.ts` (id, en) and `src/data/b2b/<code>.ts`. Footer link labels for `/plan` and `/facts` in all 8 languages |
| `/review-qr` | Indonesian only | none | none | Internal staff page, `noindex`, not in the sitemap, not linked. Intended |
| `/404` | full | | | One page |

**Expected English or Indonesian on other languages (not a gap):** the language hint bar ("View this page in English"), review originals, YouTube video titles ("Dinner Group with Fire Dance at New Dewata Cafe"), menu item names that stay as printed ("Dewata On The Pillow").

## Known gaps (to improve)

1. ~~`/agent`, `/guide`, `/plan`, `/surabaya`, `/facts` show English in zh, ru, ko, fr, ja, hi~~ **Done 2026-12-16:** all five pages are translated, text in `src/data/b2b/<code>.ts` (one file per language, same shape, checked by the types). Still open: the partner terms (commission, driver meal, minimum group) are not on the pages in any language until the owner decides; when added, they must be added to all eight languages.
2. The "online down payment" wording exists only on `/agent` and `/guide`. `/group`, `/packages`, `/reserve` and `facilities.ts` still say "50% when you book" (in all 8 languages). Change the English string and the six locale files together.
3. Native proofreading of zh, ru, ko, fr, ja, hi (`TODO.md` §3).
4. `/zh` WhatsApp buttons open the WeChat dialog; other languages send an English WhatsApp message.

## How to check (repeat after every page or text change)

```
npm run typecheck      # a missing key in any added language fails here
npm run build          # watch for "[i18n] missing <lang>" lines
python scripts/check-i18n.py   # pages x languages, untranslated pages, stray Indonesian
```

`scripts/check-i18n.py` reads `dist/`. Expected result today (2026-12-16): 0 findings. Anything else is new and should be fixed or added to this file with a reason. Keep its `SLUGS` list in step with `src/pages`.

## Rules for a new page or text

- Put all visible text in `i18n.ts` (UI) or a data file with `{ id, en }`, never inline in a component.
- Add the same keys to `locales/<code>.ts` for all six added languages in the same change, or the typecheck fails. If a page is deliberately Indonesian and English only, say so here and in the file header (see `partner.ts`).
- Update this file and `CHANGELOG.md`.
