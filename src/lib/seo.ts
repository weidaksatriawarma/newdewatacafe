import { tr } from "@/data/tr"
import { t, localeInfo, type Locale } from "@/data/i18n"
import { visibleSets, visibleMenuCategories, setLine, formatIdr } from "@/data/menu"

// FAQPage structured data. Answers must be the same text shown on the page (src/data/i18n.ts faqAll).
export function faqSchema(items: readonly (readonly [string, string, ...unknown[]])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  }
}

/** Lowest and highest per-person set price, or null when no per-person set is visible. */
export function perPersonPrices() {
  const prices = visibleSets.filter((s) => s.basis?.en === "/pax").map((s) => s.priceIdr)
  return prices.length ? { min: formatIdr(Math.min(...prices)), max: formatIdr(Math.max(...prices)) } : null
}

/** FAQ page list: the written questions plus the price question, the most common thing guests and AI assistants ask. */
export function faqList(locale: Locale): [string, string, boolean][] {
  const all = t[locale].faqAll as unknown as [string, string, boolean][]
  const p = perPersonPrices()
  const { q, a } = t[locale].fp
  return p ? [...all, [q, a.replace("{min}", p.min).replace("{max}", p.max), true]] : [...all]
}

// Questions picked from faqAll, used for both the visible list and the FAQPage JSON-LD, so they always match.
// Indexes follow faqAll order.
const pickFaq = (locale: Locale, ix: number[]) => ix.map((i) => t[locale].faqAll[i]) as unknown as [string, string, boolean][]

/** Menu page: final price, payment, live seafood, outside cake and snacks, delivery. */
export const priceFaq = (locale: Locale) => pickFaq(locale, [5, 6, 8, 16, 14])

/** Packages page: final price, payment, deposit, cancel or change, live seafood. */
export const packagesFaq = (locale: Locale) => pickFaq(locale, [5, 6, 12, 13, 8])

const taxNote = { id: "Belum termasuk pajak dan service 17%", en: "Plus 17% tax and service" }

const offer = (priceIdr: number, locale: Locale) => ({
  "@type": "Offer",
  price: String(priceIdr),
  priceCurrency: "IDR",
  description: tr(taxNote, locale),
  priceSpecification: { "@type": "PriceSpecification", price: String(priceIdr), priceCurrency: "IDR", valueAddedTaxIncluded: false },
})

/** Seafood sets as a MenuSection. Only entries visible on the page are listed (drafts disappear with PUBLIC_SHOW_DRAFT=false). */
const setsSection = (locale: Locale) => ({
  "@type": "MenuSection",
  name: t[locale].mn.sets,
  hasMenuItem: visibleSets.map((s) => ({
    "@type": "MenuItem",
    name: s.name,
    description: `${s.lines.map((l) => setLine(l, locale)).join(", ")}. ${tr(s.includes, locale)}`,
    offers: offer(s.priceIdr, locale),
  })),
})

const categorySections = (locale: Locale) =>
  visibleMenuCategories.map((m) => ({
    "@type": "MenuSection",
    name: tr(m.title, locale),
    hasMenuItem: m.items.map((i) => ({
      "@type": "MenuItem",
      name: i.name,
      ...(i.desc ? { description: tr(i.desc, locale) } : {}),
      ...(m.vegetarian ? { suitableForDiet: "https://schema.org/VegetarianDiet" } : {}),
      offers: offer(i.priceIdr, locale),
    })),
  }))

/** Menu JSON-LD. `full` = sets and a la carte dishes (Menu page); otherwise only the sets (Packages page). Returns null when nothing is visible. */
export function menuSchema(opts: { origin: string; locale: Locale; url: string; full: boolean }) {
  const { locale, url, full } = opts
  const sections = [...(visibleSets.length ? [setsSection(locale)] : []), ...(full ? categorySections(locale) : [])]
  if (!sections.length) return null
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": url + "#menu",
    name: full ? tr({ id: "Menu New Dewata Cafe", en: "New Dewata Cafe menu" }, locale) : tr({ id: "Paket seafood New Dewata Cafe", en: "New Dewata Cafe seafood sets" }, locale),
    inLanguage: localeInfo(locale).hreflang,
    url,
    provider: { "@id": opts.origin + "/#restaurant" },
    hasMenuSection: sections,
  }
}
