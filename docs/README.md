# Docs Index — New Dewata Cafe Website

Start here. All project context lives in these files so any person or AI session can pick up the work in the right place. **Status: documentation phase; no website build has started.**

## Read in this order

| # | File | What it answers |
|---|---|---|
| 0 | `../CLAUDE.md` | Rules and tooling for AI sessions (Context7, Cloudflare MCP, `shadcn-taste`, locked theme) |
| 1 | `PRD.md` | Why, for whom, goals, phases, scope, risks, open questions |
| 2 | `EXECUTION_PLAN.md` | **Step-by-step build plan with gates** (design → UI → copy → images → pages → WhatsApp → QA → deploy) |
| 2b | `MARKET_STRATEGY.md` | **Who we sell to** (domestic tour groups from Java first) and how the site wins them |
| 2c | `PRIORITIES.md` | **What to do first**: low effort, high impact → high effort |
| 2d | `IMPROVEMENT_MENU.md` | **Full menu of improvements** (SEO, GEO, GBP, conversion, off-site, ops); Weida picks |
| 2e | `SEO_KEYWORDS.md` | Keyword clusters mapped to pages (validate before use) |
| 2f | `READINESS.md` | **Before executing:** what is ready, blockers, what we need (decisions, access, owner info) |
| 2g | `CONTENT_MANIFEST.md` | **What to display on every page, and what never to display** (with sources and status) |
| 3 | `QUALITY_BAR.md` | The no-AI-slop standard and release checklist |
| 4 | `COPYWRITING.md` | How every word is written (outcome selling, honest) |
| 5 | `WHATSAPP_FUNNEL.md` | The structured WhatsApp booking form and owner handoff |
| 6 | `BUILD_SPEC.md` | What each page must display |
| 7 | `ASSETS.md` | Images, video, logo: have, need, naming, optimization |
| 8 | `reference/business-facts.md` | Address, phone, hours, Maps embed, Google attributes |
| 9 | `reference/menu-and-pricing.md` | Every set, menu item and price (with verification status) |
| 9d | `reference/image-inventory.md` | The 85 images received: where each is, quality tier, flags, rights, gaps |
| 9c | `reference/videos.md` | The 5 YouTube Shorts to embed: IDs, titles, where they go, embed spec, review flags |
| 9b | `reference/google-reviews-analysis.md` | What guests praise and criticise; proof lines; reply and review fixes |
| 10 | `reference/old-site-audit.md` | What the old site had and what to fix |
| 11 | `reference/client-content.md` | Original client copy |
| 12 | `CHANGELOG.md` | What we decided and learned, by date |
| 13 | `BACKLOG.md` | What to improve next, including SEO and GEO |

`reference/_prd-v0.1-snapshot.md` is the original single-file PRD, kept for history only.

## Where is the truth?

| Question | Source of truth |
|---|---|
| Business facts, prices, hours | `reference/` |
| What to build and in what order | `EXECUTION_PLAN.md`, `BUILD_SPEC.md` |
| How copy sounds | `COPYWRITING.md` |
| What is decided | `CHANGELOG.md` (decision log) |
| What is unknown | `PRD.md` §12 and `[TBD]` markers |

## Rules for keeping docs healthy

1. Change a fact in **one place** (`reference/`), and link to it elsewhere.
2. Log decisions and surprises in `CHANGELOG.md` the same day.
3. Put new ideas in `BACKLOG.md`; promote them to `EXECUTION_PLAN.md` when scheduled.
4. Mark every unknown `[TBD]`. Never fill gaps with guesses.
5. Update the status marks in `EXECUTION_PLAN.md` when a gate is passed.

## Next action

Weida reviews these docs and answers the blocking open questions (see `EXECUTION_PLAN.md` "Blockers"). Then **Step 1: design direction**.

- `TODO.md`: the current to-do list. `BRAND_SEARCH.md`: rank for the brand name. `LEAD_PLAN.md`: getting leads. `PRIVACY_PDP.md`: privacy law and consent.
- `BING_AI_SEARCH.md`: Bing Webmaster Tools, IndexNow and being found by AI assistants.
- `MULTILINGUAL_SEO_GEO.md`: the five languages, SEO and GEO built, lead actions and open items.
- `EVALUATION_LOG.md`: **baseline numbers, timeline of what was done, hypotheses, monthly re-evaluation routine and results log** (add a dated row each session).
- `GEO_AI_RECOMMENDATION.md`: **how ChatGPT, Gemini, Perplexity, Meta AI, Claude, Grok, DeepSeek, Qwen, Doubao pick a restaurant, evidence, and the ranked action list.**
- `I18N_COVERAGE.md`: **which pages and texts are translated and which are not** (read before adding a page or text); check script `scripts/check-i18n.py`.
