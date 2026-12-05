# seo-research: raw data and tools

Dated snapshots behind `docs/SEO_RESEARCH.md`. Keep old files (do not overwrite); add new dated files so progress can be compared.

| File | What it is |
|---|---|
| `raw/autocomplete-id-2026-12-05.tsv`, `raw/autocomplete-en-2026-12-05.tsv` | Raw Google Autocomplete suggestions (seed, expansion, suggestion). ID 1,673 rows, EN 1,132 rows |
| `keywords-classified-id.csv`, `keywords-classified-en.csv` | Heuristic intent and relevance per suggestion (`candidate`, `low`, `exclude`). Review before use |
| `keywords-master.csv` | Curated keyword table: volume band, competition, intent, target page, status. Fill `position`, `impressions`, `clicks` from Search Console after launch |

## Scripts (in `scripts/`)
- `autocomplete-harvest.py id|en`: harvest suggestions (public endpoint, no key, about 8 requests per second).
- `classify-keywords.py`: classify the harvested files.
- `make-og.py`: generate share images (needs `pip install pillow fonttools brotli`).

## Method notes and gotchas
- Browser `fetch()` to the suggest endpoint fails and background tabs throttle timers: harvest from the terminal instead.
- Keyword Planner without a campaign returns **ranges** only. Its table cannot be read with `get_page_text`; sort by "Avg. monthly searches" and zoom screenshots. Seed limit is 10 per run.
- Google Trends: read `document.body.innerText` for related queries; many niche queries show "not enough data".
- Maps: scroll the left results list (not the map) to load more.
- Do not run SERP checks at scale; a few manual checks per month are enough.

## Refresh checklist (monthly, and before launch)
1. Re-run both harvest scripts and the classifier; diff against the previous files.
2. Re-run Keyword Planner with the top seeds from `keywords-master.csv`; update bands.
3. Re-check Google Maps ratings and review counts of the competitors in `SEO_RESEARCH.md` §5, and our own.
4. Re-check the AI Overview text for "paket seafood jimbaran harga" and "makan malam rombongan jimbaran".
5. After launch: export Search Console queries and fill the master table.
