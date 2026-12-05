// Verbatim guest words with source. Source: docs/reference/google-reviews-analysis.md §8 and client-content.md.
// Owner/Weida confirmed on 2026-12-05 that reviews may be published (permission:true).
// permission:false => shown only while PUBLIC_SHOW_DRAFT is not "false" (release gate, same as menu.ts).
// Never edit words inside a quote. Never invent reviews, ratings or counts.
import type { Locale } from "./i18n"

export type Review = {
  id: string
  quote: string
  lang: "id" | "en"
  translation?: Partial<Record<Locale, string>>
  source: Record<Locale, string>
  permission: boolean
}

export const reviews: Review[] = [
  {
    id: "sunset", lang: "en", quote: "The best restaurant if you want to see sunset while have a dinner.",
    translation: { id: "Restoran terbaik kalau ingin melihat sunset sambil makan malam." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "staff", lang: "en", quote: "All of the staff are really kind and polite.",
    translation: { id: "Semua stafnya sangat ramah dan sopan." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "group", lang: "id", quote: "Cocok untuk gathering team dan acara keluarga.",
    translation: { en: "Great for team gatherings and family events." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "sand", lang: "en", quote: "Dining with our feet in the sand.",
    translation: { id: "Makan malam dengan kaki di atas pasir." },
    source: { id: "Ulasan Google Maps, diterjemahkan dari bahasa Prancis", en: "Google Maps review, translated from French" }, permission: true,
  },
  {
    id: "perth", lang: "en",
    quote: "Beautiful 10 out of 10. Very good here, Nice Seafood Nice People, Beautiful atmosphere and a good price, beautiful, thank you.",
    translation: { id: "Indah, 10 dari 10. Seafood enak, orang-orangnya baik, suasana indah, dan harga bagus." },
    source: { id: "Tamu dari Perth, Australia", en: "Guest from Perth, Australia" }, permission: true,
  },
]

export const showDraftReviews = import.meta.env.PUBLIC_SHOW_DRAFT !== "false"
export const visibleReviews = reviews.filter((r) => r.permission || showDraftReviews)

/**
 * What to show for a visitor's language. The main text is in the visitor's language (the guest's own words when the
 * review was written in it, otherwise our translation). The guest's original words are kept as a second line, so the
 * quote stays verifiable.
 */
export function localizeReview(r: Review, locale: Locale) {
  const translated = r.lang !== locale ? r.translation?.[locale] : undefined
  return translated
    ? { text: translated, lang: locale, original: { text: r.quote, lang: r.lang } }
    : { text: r.quote, lang: r.lang, original: undefined }
}
