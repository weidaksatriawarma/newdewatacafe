// Data files (menu, facilities, photo alts) keep Indonesian and English next to each other.
// The other languages look their text up by the English string, in src/data/locales/*.ts.
import type { Locale } from "./i18n"
import * as zh from "./locales/zh"
import * as ru from "./locales/ru"
import * as ko from "./locales/ko"
import * as fr from "./locales/fr"
import * as ja from "./locales/ja"
import * as hi from "./locales/hi"

const added = { zh, ru, ko, fr, ja, hi }
type Pair = { id: string; en: string }

export function tr(text: Pair, locale: Locale): string
export function tr(text: Pair | undefined, locale: Locale): string | undefined
export function tr(text: Pair | undefined, locale: Locale) {
  if (!text) return undefined
  if (locale === "id" || locale === "en") return text[locale]
  const found = added[locale].data[text.en]
  // Identical Indonesian and English means a name or ingredient list that stays as printed.
  if (!found && text.id !== text.en) console.warn(`[i18n] missing ${locale}: ${text.en}`)
  return found ?? text.en
}

export const portionWord = (locale: Locale) => (locale === "id" ? "porsi " : locale === "en" ? "portion " : added[locale].portion)

/** A review's text in the visitor's language: the translation from reviews.ts or from the locale file. */
export const reviewText = (reviewId: string, locale: Locale, own?: { id?: string; en?: string }) =>
  locale === "id" || locale === "en" ? own?.[locale] : added[locale].reviews[reviewId]
