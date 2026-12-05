import { t, type Locale } from "@/data/i18n"
import { visibleSets, visibleMenuCategories } from "@/data/menu"

// FAQPage structured data. Answers must be the same text shown on the page (src/data/i18n.ts faqAll).
export function faqSchema(items: readonly (readonly [string, string, boolean])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  }
}

// The three price-related questions from faqAll (final price, payment, live seafood). Shown on Menu and Packages,
// and used for their FAQPage JSON-LD, so the markup always matches the visible text. Indexes follow faqAll order.
export const priceFaq = (locale: Locale) => [5, 6, 8].map((i) => t[locale].faqAll[i]) as unknown as [string, string, boolean][]

const taxNote = { id: "Belum termasuk pajak dan service 17%", en: "Plus 17% tax and service" } as const
const counts = {
  id: { lobster: "lobster", fish: "ikan", prawn: "udang", mussel: "kerang", calamari: "calamari", crab: "kepiting" },
  en: { lobster: "lobster", fish: "fish", prawn: "prawns", mussel: "mussels", calamari: "calamari", crab: "crab" },
} as const

const offer = (priceIdr: number, locale: Locale) => ({
  "@type": "Offer",
  price: String(priceIdr),
  priceCurrency: "IDR",
  description: taxNote[locale],
  priceSpecification: { "@type": "PriceSpecification", price: String(priceIdr), priceCurrency: "IDR", valueAddedTaxIncluded: false },
})

/** Seafood sets as a MenuSection. Only entries visible on the page are listed (drafts disappear with PUBLIC_SHOW_DRAFT=false). */
const setsSection = (locale: Locale) => ({
  "@type": "MenuSection",
  name: t[locale].mn.sets,
  hasMenuItem: visibleSets.map((s) => ({
    "@type": "MenuItem",
    name: s.name,
    description: `${(Object.keys(counts[locale]) as (keyof typeof counts.id)[]).map((k) => `${s.items[k]} ${counts[locale][k]}`).join(", ")}. ${t[locale].pk.includesText}`,
    offers: offer(s.priceIdr, locale),
  })),
})

const categorySections = (locale: Locale) =>
  visibleMenuCategories.map((m) => ({
    "@type": "MenuSection",
    name: m.title[locale],
    hasMenuItem: m.items.map((i) => ({
      "@type": "MenuItem",
      name: i.name,
      ...(i.desc ? { description: i.desc[locale] } : {}),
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
    name: full ? (locale === "id" ? "Menu New Dewata Cafe" : "New Dewata Cafe menu") : (locale === "id" ? "Paket seafood New Dewata Cafe" : "New Dewata Cafe seafood sets"),
    inLanguage: locale,
    url,
    provider: { "@id": opts.origin + "/#restaurant" },
    hasMenuSection: sections,
  }
}
