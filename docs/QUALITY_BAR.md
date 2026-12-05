# QUALITY_BAR — No AI Slop

The site must look and read like it was made by a thoughtful designer and a good copywriter who has been to this beach, not generated in one pass. This file is the standard. Every step in `EXECUTION_PLAN.md` is checked against it.

> "AI slop" = generic, interchangeable, over-polished-but-empty output: same gradient hero, same three feature cards, same stock phrases, invented facts.

## 1. Banned patterns

**Layout and visuals**
- The default SaaS look: centered hero + gradient blob + three identical icon cards + logo cloud
- Identical card grids repeated down the page with no change of rhythm
- Emoji as icons or bullets, decorative emoji in headings
- Gradient text, glass-blur cards, neon glows, floating abstract shapes
- Stock or AI-generated food and people in the **final** site. **Exception (build phase only): flagged Unsplash placeholders per `ASSETS.md` §1b, replaced before launch**
- Cramped text over busy photos with no overlay or contrast
- Fake UI details: invented badges ("#1 in Jimbaran"), fake star bars, fake counters
- Clip-art Balinese motifs, tacky "ethnic" fonts

**Copy**
- Filler phrases: "elevate your experience", "unforgettable journey", "hidden gem", "culinary adventure", "nestled", "tapestry", "immerse yourself", "discover the magic", "look no further"
- Empty superlatives (best, finest, world-class) without proof
- Three-word rhythm lists ("Fresh. Local. Delicious.") used everywhere
- Em dash chains and "It's not just X, it's Y" constructions
- Generic CTAs: "Learn more", "Submit", "Get started"
- Invented reviews, ratings, awards, counts, scarcity, discounts, guarantees

**Code**
- Hardcoded prices or facts inside components (use `src/data/`)
- Unverified library APIs (look up in Context7)
- Re-theming the locked shadcn preset
- Unused dependencies and dead code, leftover template text ("Astro App", the default README)
- Huge unoptimized images, layout shift, render-blocking scripts

## 2. What good looks like (design)

- **Photography leads.** Real photos of this beach, this food, this show. If we lack good ones, we say so and shoot or wait rather than fill the gap with stock.
- **Variation in rhythm.** Full-bleed image sections, tight text sections, a table, a quote, a map. No two adjacent sections share the same structure.
- **Strong hierarchy.** One clear thing per screen. Large, confident type; generous white space inside the black/neutral theme.
- **Real content shapes the layout.** Package cards look like menus (items with quantities, price, inclusions), not marketing tiles.
- **Restraint.** Few colors, few effects. Motion is subtle and only where it helps (image fade-in, sheet open). Respect `prefers-reduced-motion`.
- **Balinese touches, small.** A thin divider or section mark, never a costume.
- **Mobile is the real design.** Check at 375 px first, then 1280 px.
- **One obvious action.** WhatsApp CTA is always findable and never fights the content.
- **Specific details** that show the site knows the place: the 17:30 sunset arrival, Kedonganan beach, the grill, the dance show, rice in a bamboo basket, coconut and welcome drink.

## 3. What good looks like (copy)

- Sounds like a warm, direct host. Read aloud: if it sounds like a brochure or a chatbot, rewrite.
- Concrete over abstract: "12 grilled prawns, 1 lobster, rice in a bamboo basket", not "a feast of the sea".
- Outcome first, per `COPYWRITING.md`. Honest, with only confirmed facts.
- Each section has one job and a reason to exist. Cut anything that does not raise belief, cut effort, or move to the next step.
- English and Indonesian written natively.

## 4. Process rules that prevent slop

1. **Never build blind.** Read the docs for the step first.
2. **Show options, not one answer,** for design direction and hero copy (2 to 3), then wait for a choice.
3. **No placeholder dressed as content.** Placeholders are visible and labeled `[TBD]` in the doc and in code; they are reported, not disguised.
4. **Facts come from `docs/reference/` only.** If it is not there, ask.
5. **Small slices, reviewed.** One page or component at a time, in a browser, at two widths.
6. **Look at it.** Take screenshots before saying "done". If it looks like a template, redo it.
7. **Say what is not done.** Honest status beats a polished summary.

## 5. Review questions (ask before approving anything)

- Could this page belong to any other restaurant? If yes, what is specific to New Dewata?
- Is there a real photo doing the work, or a decoration?
- Would a tourist on a phone know what to do and what it costs within 5 seconds?
- Is every claim something we can prove or the owner confirmed?
- Does it read like a person wrote it?
- Does it still look good with the real (imperfect) photos and long Indonesian text?

## 6. Release checklist

- [ ] No banned patterns (§1) found in a full read-through
- [ ] Hero and gallery use real, good photos; **no `placeholder: true` image remains in `src/data`**; no Unsplash credits left
- [ ] All copy approved and in both languages; no filler phrases
- [ ] Prices match `reference/menu-and-pricing.md` and show "+17% tax & service"
- [ ] WhatsApp flow tested on real phones, owner received sample messages
- [ ] 375 px and 1280 px screenshots reviewed; no overflow, no cramped text
- [ ] AA contrast; keyboard and focus work; images have alt text in both languages
- [ ] LCP < 2.5 s, Lighthouse mobile ≥ 90, images optimized
- [ ] Shadcn theme untouched; no template leftovers; no dead code
- [ ] `npm run typecheck`, `npm run lint`, `npm run build` pass
- [ ] Owner approved the final site
